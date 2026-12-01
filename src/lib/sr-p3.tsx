// Story 4 (सुरंग 33) Part 3 "बड़ोग" shots. Each returns SVG for a 1080x1920 frame; t = seconds.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { ManFace } from './kp-people';
import { FONT } from './fonts';
import { COLD, Dhaniram, GirlFace, Hand, INK, mixHex, Pine, Ridge, Snow, SNOW, TunnelMouth } from './sr';

const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const ease = (p: number) => p * p * (3 - 2 * p);

// Low fog banks drifting across. y = their centre line.
const FogBands: React.FC<{ t: number; y: number; opacity?: number; color?: string }> = ({ t, y, opacity = 0.6, color = '#e6ecf2' }) => (
  <g opacity={opacity}>
    {[0, 1, 2, 3, 4].map((i) => {
      const cx = ((i * 380 + t * (14 + i * 5)) % 1700) - 300;
      return <ellipse key={i} cx={cx} cy={y + (i % 3) * 70 - 70} rx={460} ry={70 + (i % 2) * 30} fill={color} opacity={0.45} />;
    })}
  </g>
);

// A white hill taxi, side view, heading right. Origin = between the wheels on the road.
const Taxi: React.FC<{ x: number; y: number; s?: number; t: number; lights?: boolean }> = ({ x, y, s = 1, t, lights = true }) => {
  const bump = Math.abs(noise2D('tx', t * 3, 0)) * 3;
  return (
    <g transform={`translate(${x} ${y - bump}) scale(${s})`}>
      <path d="M -230 -40 L -230 -120 Q -220 -150 -180 -158 L -120 -230 Q -100 -250 -60 -250 L 100 -250 Q 140 -250 160 -220 L 210 -150 Q 250 -140 250 -100 L 250 -40 Z" fill="#e9ebee" />
      <path d="M -110 -222 L -60 -238 L 40 -238 L 40 -160 L -160 -160 Z" fill="#2a3442" />
      <path d="M 56 -238 L 100 -238 Q 128 -236 144 -214 L 182 -160 L 56 -160 Z" fill="#2a3442" />
      <rect x={-230} y={-96} width={480} height={12} fill="#c9a227" />
      <rect x={-30} y={-268} width={80} height={20} rx={4} fill="#c9a227" />
      {[-140, 160].map((wx) => <g key={wx}><circle cx={wx} cy={-30} r={44} fill="#121318" /><circle cx={wx} cy={-30} r={18} fill="#8a8f98" /></g>)}
      {lights && <ellipse cx={262} cy={-110} rx={14} ry={10} fill="#fff4c8" />}
      {lights && <path d="M 262 -110 L 600 -170 L 600 -40 Z" fill="#fff4c8" opacity={0.12} />}
    </g>
  );
};

// ---------- Morning: the road to Barog, the station, the quarter ----------

export const HillRoad: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g>
    <defs>
      <linearGradient id="p3Dawn" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#7b8aa3" />
        <stop offset="100%" stopColor="#d9dde3" />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#p3Dawn)" />
    <Ridge y={700} amp={180} seed="hr1" fill="#7d8ea4" snowCap={34} />
    <Ridge y={960} amp={120} seed="hr2" fill="#5e6f84" snowCap={24} />
    <FogBands t={t} y={1000} opacity={0.7} />
    {Array.from({ length: 9 }).map((_, i) => <Pine key={i} x={40 + i * 130} y={1210 + (i % 2) * 20} h={240 + (i % 3) * 50} fill="#2b4440" />)}
    <path d="M -40 1300 C 300 1250 700 1340 1120 1280 L 1120 1380 C 700 1440 300 1350 -40 1400 Z" fill="#3f444c" />
    <path d="M -40 1350 C 300 1300 700 1390 1120 1330" stroke="#d8d2c2" strokeWidth={5} strokeDasharray="40 30" fill="none" />
    <Taxi x={-200 + p * 1500} y={1340 - Math.sin(p * Math.PI) * 30} s={0.7} t={t} />
    <rect x={-40} y={1400} width={1160} height={520} fill="#dfe6ee" />
    {[120, 930].map((x, i) => <Pine key={x} x={x} y={1800 + i * 30} h={460} fill="#1d342e" />)}
    <FogBands t={t + 7} y={1500} opacity={0.5} />
  </g>
);

// Barog station: the yellow nameboard, a small stone station, the tunnel in the mist behind.
export const Station: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill="#cfd6df" />
    <Ridge y={600} amp={150} seed="st" fill="#8b9bb0" snowCap={30} />
    <g opacity={0.65}><TunnelMouth t={t} cx={760} cy={1120} s={0.5} night={0.2} /></g>
    <FogBands t={t} y={900} opacity={0.6} />
    <rect x={60} y={900} width={520} height={360} fill="#8f8577" />
    <path d="M 30 910 L 320 760 L 610 910 Z" fill="#7a2a2e" />
    <path d="M 30 910 L 320 760 L 610 910" stroke={SNOW} strokeWidth={14} fill="none" />
    {[130, 280, 430].map((x) => <rect key={x} x={x} y={1000} width={90} height={150} rx={6} fill="#3a2a20" />)}
    <rect x={0} y={1260} width={1080} height={660} fill="#dde4ec" />
    <rect x={0} y={1330} width={1080} height={16} fill="#3a3d45" />
    <rect x={0} y={1420} width={1080} height={16} fill="#3a3d45" />
    {/* The nameboard. */}
    <g transform="translate(700 1290)">
      {[-150, 150].map((x) => <rect key={x} x={x - 8} y={-40} width={16} height={60} fill="#2a2a2a" />)}
      <rect x={-210} y={-300} width={420} height={260} rx={10} fill="#f2c230" stroke="#1a1a1a" strokeWidth={10} />
      <text x={0} y={-190} textAnchor="middle" fontFamily={FONT.caption} fontWeight={800} fontSize={86} fill="#111">बड़ोग</text>
      <text x={0} y={-90} textAnchor="middle" fontFamily="Consolas, monospace" fontWeight={700} fontSize={74} fill="#111">BAROG</text>
    </g>
    <Snow t={t} n={30} wind={15} opacity={0.6} />
  </g>
);

// Title backdrop: Tunnel 33 in the morning mist.
export const TitleMist: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g>
    <rect width={1080} height={1920} fill="#2a3242" />
    <Ridge y={820} amp={120} seed="tm3" fill="#1d2536" snowCap={22} />
    <g transform={`translate(540 1400) scale(${1 + ease(p) * 0.08}) translate(-540 -1400)`}>
      <TunnelMouth t={t} cx={540} cy={1520} s={1.02} night={0.6} />
    </g>
    <FogBands t={t} y={1350} opacity={0.35} color="#9aa6b8" />
    <Snow t={t} n={40} wind={20} opacity={0.6} />
  </g>
);

// The gangman's quarter: stone and tin, a chimney smoking, a coal angithi glowing — and Dhaniram on
// his bench. door 0..1 opens the door. who 0..1 = his younger brother standing in it (no shadow).
const Quarter: React.FC<{ t: number; door: number; who: number }> = ({ t, door, who }) => (
  <g>
    <rect x={120} y={760} width={760} height={560} fill="#7e766a" />
    {Array.from({ length: 8 }).map((_, r) => <path key={r} d={`M 120 ${800 + r * 66} H 880`} stroke="#5d564c" strokeWidth={4} />)}
    <path d="M 80 780 L 500 600 L 920 780 Z" fill="#5a636e" />
    {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M ${120 + i * 80} ${762 - (i < 5 ? i : 9 - i) * 34} V 780`} stroke="#48505a" strokeWidth={6} />)}
    <path d="M 80 780 L 500 600 L 920 780" stroke={SNOW} strokeWidth={16} fill="none" />
    <rect x={700} y={560} width={60} height={140} fill="#5d564c" />
    {[0, 1, 2].map((i) => {
      const ph = (t * 0.25 + i / 3) % 1;
      return <circle key={i} cx={730 + Math.sin(ph * 6 + i) * 30} cy={540 - ph * 300} r={30 + ph * 60} fill="#b9c0c9" opacity={0.4 * (1 - ph)} />;
    })}
    {/* Door: dark inside; it swings in. */}
    <rect x={420} y={960} width={190} height={360} fill="#0d0b09" />
    <path d={`M 420 960 L ${420 + 190 * (1 - door * 0.85)} ${960 + door * 30} L ${420 + 190 * (1 - door * 0.85)} ${1320 - door * 30} L 420 1320 Z`} fill="#5a3a24" stroke="#2b1c12" strokeWidth={8} />
    <rect x={720} y={960} width={110} height={110} fill="#2b3442" stroke="#2b1c12" strokeWidth={10} />
  </g>
);

// His younger brother, twenty-four for forty years: sweater, trousers, a still smile. Origin = feet.
const BoyFull: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-1, 1].map((sd) => <rect key={sd} x={sd * 42 - 28} y={-430} width={56} height={420} rx={22} fill="#3a3a44" />)}
    {[-1, 1].map((sd) => <rect key={`f${sd}`} x={sd * 42 - 34} y={-30} width={68} height={30} rx={12} fill="#1a1412" />)}
    <path d="M -130 -860 C -160 -720 -150 -500 -120 -420 L 120 -420 C 150 -500 160 -720 130 -860 Z" fill="#6b2f2a" />
    {[-1, 1].map((sd) => <path key={`a${sd}`} d={`M ${sd * 126} -840 C ${sd * 176} -730 ${sd * 176} -580 ${sd * 156} -480`} stroke="#6b2f2a" strokeWidth={58} fill="none" strokeLinecap="round" />)}
    {[-760, -680, -600, -520].map((yy) => <path key={yy} d={`M -128 ${yy} H 128`} stroke="#000" strokeOpacity={0.15} strokeWidth={5} />)}
    <ManFace cx={0} cy={-1000} s={0.45} t={t} id="bro" headOnly />
  </g>
);

// The quarter in the morning sun. who 0..1: the brother has stepped out onto the sunlit snow in front of
// the door — the bench has a shadow, Dhaniram has a shadow; he doesn't.
export const QuarterWide: React.FC<{ t: number; door: number; who: number; push?: number }> = ({ t, door, who, push = 0 }) => (
  <g>
    <g transform={`translate(515 1380) scale(${1 + ease(push) * 0.7}) translate(-515 -1380)`}>
      <rect width={1080} height={1920} fill="#cdd5de" />
      <Ridge y={560} amp={160} seed="qw" fill="#8b9bb0" snowCap={30} />
      <g opacity={0.6}><TunnelMouth t={t} cx={250} cy={820} s={0.35} night={0.25} /></g>
      <FogBands t={t} y={700} opacity={0.6} />
      <Quarter t={t} door={door} who={who} />
      <rect x={0} y={1320} width={1080} height={600} fill="#eef2f6" />
      {/* Shadows on the sunlit snow: a strip along the wall, the bench's, his — and none under the brother. */}
      <path d="M 120 1320 L 880 1320 L 900 1345 L 140 1345 Z" fill="#9aa6b6" opacity={0.6} />
      <rect x={620} y={1330} width={300} height={40} rx={10} fill="#6a4a30" />
      <path d="M 640 1370 L 900 1370 L 1010 1470 L 750 1470 Z" fill="#7d8ca0" opacity={0.75} />
      <ellipse cx={850} cy={1440} rx={120} ry={26} fill="#7d8ca0" opacity={0.6} />
      {who > 0 && <g opacity={who}><BoyFull x={515} y={1600} s={0.5} t={t} /></g>}
      <Dhaniram cx={780} cy={1080} s={0.42} t={t} id="dqw" shawl eyes="closed" />
      <ellipse cx={330} cy={1440} rx={70} ry={24} fill="#2b2b2b" />
      <ellipse cx={330} cy={1430} rx={50} ry={16} fill="#ff7a2a" opacity={0.8 + 0.2 * Math.sin(t * 7)} />
      <circle cx={330} cy={1420} r={90} fill="#ff9a4a" opacity={0.12} />
    </g>
    <Snow t={t} n={30} wind={15} opacity={0.6} />
  </g>
);

// Dhaniram close, on his bench in the mist. eyes closed = looking down.
export const UncleClose: React.FC<{ t: number; talk: number; eyes: 'open' | 'closed'; tilt?: number; look?: number; p?: number }> = ({ t, talk, eyes, tilt = 0, look = 0, p = 0 }) => (
  <g>
    <rect width={1080} height={1920} fill="#b9c3cf" />
    <Ridge y={520} amp={120} seed="uc" fill="#8b9bb0" snowCap={26} />
    <FogBands t={t} y={700} opacity={0.6} />
    <rect x={0} y={900} width={1080} height={1020} fill="#7e766a" opacity={0.5} />
    <circle cx={180} cy={1500} r={260} fill="#ff9a4a" opacity={0.1 + 0.03 * Math.sin(t * 7)} />
    <Dhaniram cx={540} cy={880 - ease(p) * 30} s={1.45 + ease(p) * 0.15} t={t} id="duc" talk={talk} eyes={eyes} tilt={tilt} look={look} shawl />
  </g>
);

// ---------- The legend (sepia, like an old photograph) ----------

const SEPIA = { bg: '#cdb48a', mid: '#9c8460', dark: '#3a2c1c', ink: '#21180f' };

// An engineer in a sola topi and long coat, his dog beside him, at the unfinished tunnel. shot = the
// gunshot: a flash, crows scattering, and he is no longer there.
export const Legend: React.FC<{ t: number; shot: number; p: number }> = ({ t, shot, p }) => {
  const gone = shot >= 1;
  return (
    <g>
      <rect width={1080} height={1920} fill={SEPIA.bg} />
      <g transform={`translate(540 1200) scale(${1 + ease(p) * 0.1}) translate(-540 -1200)`}>
        <Ridge y={700} amp={170} seed="lg" fill={SEPIA.mid} />
        <rect x={120} y={760} width={840} height={520} fill={SEPIA.mid} />
        <path d="M 330 1280 L 330 1060 A 210 210 0 0 1 750 1060 L 750 1280 Z" fill={SEPIA.dark} />
        {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={180 + i * 130} y={1180 + (i % 2) * 30} width={14} height={120} fill={SEPIA.dark} transform={`rotate(${(i % 3) * 8 - 8} ${187 + i * 130} 1240)`} />)}
        <rect x={0} y={1280} width={1080} height={640} fill={mixHex(SEPIA.bg, '#ffffff', 0.15)} />
        {!gone && (
          <g transform="translate(850 1420)" fill={SEPIA.ink}>
            <path d="M -50 0 L -40 -260 C -80 -280 -90 -420 -60 -470 C -40 -500 40 -500 60 -470 C 90 -420 80 -280 40 -260 L 50 0 Z" />
            <circle cx={0} cy={-530} r={42} />
            <ellipse cx={0} cy={-560} rx={78} ry={18} />
            <path d="M -48 -560 Q 0 -640 48 -560 Z" />
          </g>
        )}
        <g transform="translate(690 1430)" fill={SEPIA.ink}>
          <ellipse cx={0} cy={-60} rx={70} ry={34} />
          {[-45, -20, 25, 50].map((x) => <rect key={x} x={x - 7} y={-60} width={14} height={60} />)}
          <circle cx={70} cy={-100} r={28} />
          <path d="M 88 -100 l 34 8 l -30 14 Z" />
          <path d="M -66 -70 q -40 -40 -20 -80" stroke={SEPIA.ink} strokeWidth={12} fill="none" />
        </g>
        {shot > 0 && Array.from({ length: 9 }).map((_, i) => {
          const k = ease(Math.min(1, shot * 1.3)), x = 200 + i * 90 + noise2D(`cr${i}`, t, 0) * 20, y = 760 - k * (300 + (i % 4) * 120);
          return <path key={i} d={`M ${x - 30} ${y} q 15 -20 30 0 q 15 -20 30 0`} stroke={SEPIA.ink} strokeWidth={8} fill="none" opacity={k > 0.05 ? 1 : 0} />;
        })}
      </g>
      <rect width={1080} height={1920} fill="#ffffff" opacity={shot > 0 ? Math.max(0, 1 - shot * 4) * 0.9 : 0} />
    </g>
  );
};

// ---------- What the tunnel does ----------

// A pale hand reaching out of the black of the tunnel mouth.
export const TunnelHand: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g>
    <rect width={1080} height={1920} fill="#1b2232" />
    <g transform="translate(540 1200) scale(1.9) translate(-540 -1200)">
      <TunnelMouth t={t} cx={540} cy={1260} s={1} night={0.7} />
    </g>
    <rect width={1080} height={1920} fill="#000" opacity={0.25} />
    <g opacity={0.2 + ease(p) * 0.8}>
      <Hand x={540} y={1150 + ease(p) * 420} rot={0} s={0.5 + ease(p) * 1.3} skin="#c9d6e6" line="#1b2232" spread={1.2} frost={0.5} />
    </g>
  </g>
);

// Five nights over the tunnel: five moons appear one by one; the fifth is red, and the clock says 3:33.
export const FiveNights: React.FC<{ t: number; times: number[] }> = ({ t, times }) => (
  <g>
    <rect width={1080} height={1920} fill="#070a12" />
    <g transform="translate(540 1400) scale(1.1) translate(-540 -1400)">
      <TunnelMouth t={t} cx={540} cy={1560} s={1} night={0.9} />
    </g>
    {times.map((at, i) => {
      const o = ease(prog(t, at, at + 0.4)), red = i === 4;
      return (
        <g key={i} opacity={o}>
          <circle cx={180 + i * 180} cy={560} r={58} fill={red ? '#d0202a' : '#dfe8f6'} />
          {!red && <circle cx={180 + i * 180 + 22} cy={548} r={50} fill="#070a12" opacity={0.85 - i * 0.18} />}
          {red && <circle cx={180 + i * 180} cy={560} r={120} fill="#d0202a" opacity={0.2} />}
          <text x={180 + i * 180} y={680} textAnchor="middle" fontFamily={FONT.caption} fontWeight={800} fontSize={40} fill={red ? '#ff3b3b' : '#9fb0cf'}>{i + 1}</text>
        </g>
      );
    })}
  </g>
);

// Two figures walking hand in hand into the tunnel at night (p 0..1 = how far in).
export const WalkIn: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const k = ease(p), s = 1 - k * 0.65, y = 1700 - k * 430;
  return (
    <g>
      <rect width={1080} height={1920} fill="#070a12" />
      <TunnelMouth t={t} cx={540} cy={1280} s={1.05} night={0.9} />
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${540 + sd * 70 * s} ${y}) scale(${s})`}>
          <path d="M -60 0 L -54 -300 C -90 -320 -100 -440 -80 -500 C -66 -540 -34 -548 -26 -566 C -50 -600 -46 -670 0 -678 C 46 -670 50 -600 26 -566 C 34 -548 66 -540 80 -500 C 100 -440 90 -320 54 -300 L 60 0 Z" fill="#020306" stroke="#2a3446" strokeWidth={4} />
        </g>
      ))}
      <path d={`M ${540 - 70 * s + 70 * s} ${y - 330 * s} H ${540 + 70 * s - 70 * s}`} stroke="#020306" strokeWidth={30 * s} />
      <Snow t={t} n={30} wind={10} opacity={0.4} />
    </g>
  );
};

// From inside the tunnel: the mouth is white daylight. One figure walks out into it; another stays in
// the dark, a hand on the wall.
export const OneOut: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const k = ease(p);
  return (
    <g>
      <rect width={1080} height={1920} fill="#05070c" />
      <path d="M 240 1500 L 240 900 A 300 300 0 0 1 840 900 L 840 1500 Z" fill="#eef3f8" />
      <circle cx={540} cy={1000} r={480} fill="#eef3f8" opacity={0.12} />
      <g transform={`translate(${540 + k * 20} ${1500 - k * 40}) scale(${0.55 - k * 0.2})`}>
        <path d="M -60 0 L -54 -300 C -90 -320 -100 -440 -80 -500 C -66 -540 -34 -548 -26 -566 C -50 -600 -46 -670 0 -678 C 46 -670 50 -600 26 -566 C 34 -548 66 -540 80 -500 C 100 -440 90 -320 54 -300 L 60 0 Z" fill="#141a26" />
      </g>
      <path d="M 0 1920 L 0 300 Q 540 0 1080 300 L 1080 1920 Z" fill="none" stroke="#0b0f18" strokeWidth={260} />
      <g transform="translate(250 1900) scale(1.5)">
        <path d="M -60 0 L -54 -300 C -90 -320 -100 -440 -80 -500 C -66 -540 -34 -548 -26 -566 C -50 -600 -46 -670 0 -678 C 46 -670 50 -600 26 -566 C 34 -548 66 -540 80 -500 C 100 -440 90 -320 54 -300 L 60 0 Z" fill="#020306" stroke="#1d2536" strokeWidth={3} />
        <path d="M -70 -480 C -130 -460 -170 -420 -190 -400" stroke="#020306" strokeWidth={30} strokeLinecap="round" />
      </g>
    </g>
  );
};

// ⚡ The brother's face, right in front of you: cold, eyeshine, too still.
export const BrotherScare: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill="#05070c" />
    <ManFace cx={540} cy={900} s={2.7} t={t} id="brs" pal="phone" eyes="shine" headOnly />
  </g>
);

// ---------- The taxi back ----------

// The road above the tunnel: the taxi on the hairpin, the mouth of Tunnel 33 below it.
export const RoadAbove: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g>
    <rect width={1080} height={1920} fill="#5b6a80" />
    <Ridge y={560} amp={140} seed="ra" fill="#3f4c60" snowCap={24} />
    <FogBands t={t} y={700} opacity={0.4} color="#c5cfdb" />
    <path d="M -40 980 C 300 900 800 1000 1120 920 L 1120 1010 C 800 1090 300 990 -40 1070 Z" fill="#2f343c" />
    <Taxi x={1250 - p * 1500} y={1040} s={0.55} t={t} />
    <rect x={-40} y={1060} width={1160} height={860} fill="#7d8ea4" />
    <g transform="translate(540 1500) scale(0.85) translate(-540 -1500)"><TunnelMouth t={t} cx={540} cy={1780} s={1} night={0.6} /></g>
    {[100, 980].map((x) => <Pine key={x} x={x} y={1400} h={380} fill="#1d342e" />)}
  </g>
);

// Inside the taxi: the windscreen and the rear-view mirror. In the mirror, the back seat — and her,
// smiling. zoom 0..1 pushes into the mirror; close: she is right behind his shoulder; empty: no one.
export const Mirror: React.FC<{ t: number; zoom: number; close: number; empty?: boolean; talk?: number }> = ({ t, zoom, close, empty = false, talk = 0 }) => {
  const z = 1 + ease(zoom) * 1.3;
  return (
    <g>
      <g transform={`translate(540 ${420 + ease(zoom) * 320}) scale(${z}) translate(-540 -420)`}>
        <rect width={1080} height={1920} fill="#1a1f29" />
        <path d="M 0 0 H 1080 V 1100 Q 540 1020 0 1100 Z" fill="#8a99ad" />
        <FogBands t={t} y={700} opacity={0.6} color="#c5cfdb" />
        {Array.from({ length: 6 }).map((_, i) => <Pine key={i} x={((i * 220 - t * 300) % 1400 + 1400) % 1400 - 160} y={1000} h={300} fill="#3a4a48" />)}
        <path d="M 0 1100 Q 540 1020 1080 1100 L 1080 1920 L 0 1920 Z" fill="#121620" />
        <rect x={530} y={0} width={20} height={330} fill="#0d0f14" />
        <defs><clipPath id="mirrorClip"><rect x={300} y={320} width={480} height={200} rx={40} /></clipPath></defs>
        <rect x={290} y={310} width={500} height={220} rx={46} fill="#0d0f14" />
        <g clipPath="url(#mirrorClip)">
          <rect x={300} y={320} width={480} height={200} fill="#4a4237" />
          <rect x={300} y={430} width={480} height={90} fill="#3a332b" />
          <rect x={300} y={320} width={140} height={110} fill="#8a99ad" />
          {!empty && <GirlFace cx={close > 0 ? 560 : 600} cy={close > 0 ? 470 : 440} s={close > 0 ? 0.62 + ease(close) * 0.35 : 0.36} t={t} id="mir" copy={1} smile={0.95} talk={talk} look={-0.2} voidEyes={close > 0.5} />}
        </g>
        <path d="M 320 330 L 420 330 L 340 500 Z" fill="#ffffff" opacity={0.06} />
      </g>
    </g>
  );
};

// He turns round: the back seat, empty. Fog going past the rear window.
export const BackSeat: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill="#2a2620" />
    <rect x={80} y={360} width={920} height={520} rx={60} fill="#8a99ad" />
    <g clipPath="url(#bsWin)"><FogBands t={t} y={600} opacity={0.7} color="#d5dde6" />{Array.from({ length: 4 }).map((_, i) => <Pine key={i} x={((i * 300 + t * 260) % 1300) - 100} y={880} h={260} fill="#3a4a48" />)}</g>
    <defs><clipPath id="bsWin"><rect x={80} y={360} width={920} height={520} rx={60} /></clipPath></defs>
    <rect x={40} y={860} width={1000} height={560} rx={70} fill="#4a4237" />
    {[300, 540, 780].map((x) => <rect key={x} x={x - 6} y={900} width={12} height={480} fill="#000" opacity={0.15} />)}
    <rect x={0} y={1380} width={1080} height={340} rx={50} fill="#3a332b" />
    <rect x={0} y={1720} width={1080} height={200} fill="#14161c" />
  </g>
);
