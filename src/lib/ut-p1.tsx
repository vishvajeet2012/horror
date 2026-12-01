// Story 5 (उतारा) Part 1 "चौराहा" shots. Each returns SVG for a 1080x1920 frame; t = seconds.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { FONT } from './fonts';
import { Door, Smoke } from './props';
import { AMBER, Ankit, Dadi, ease, FogBank, Ghoonghat, GOLD, Hand, INK, mixHex, Peepal, PrintRing, RED, SINDOOR, Utaara } from './ut';

export const Black: React.FC = () => <rect width={1080} height={1920} fill={INK} />;

// Zoom a whole shot toward (cx, cy): z = scale.
export const Zoom: React.FC<{ z: number; cx: number; cy: number; children: React.ReactNode }> = ({ z, cx, cy, children }) => (
  <g transform={`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>
);

// Night sky: blue-black overhead easing to a dim horizon glow at hz, twinkling stars, a moon with a
// wide halo and a few craters, thin clouds drifting across it with moonlit edges. t = twinkle/drift.
export const NightSky: React.FC<{ id: string; moon?: [number, number]; top?: string; bottom?: string; t?: number; hz?: number }> = ({
  id, moon = [800, 360], top = '#02040a', bottom = '#24304a', t = 0, hz = 1000,
}) => (
  <g>
    <defs>
      <linearGradient id={`sky-${id}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={top} />
        <stop offset="40%" stopColor="#0a1224" />
        <stop offset={`${Math.min(98, (hz / 1920) * 100)}%`} stopColor={bottom} />
        <stop offset="100%" stopColor={bottom} />
      </linearGradient>
      <radialGradient id={`moon-${id}`}>
        <stop offset="0%" stopColor="#e6ecf6" stopOpacity={0.55} />
        <stop offset="30%" stopColor="#9fb4d6" stopOpacity={0.2} />
        <stop offset="100%" stopColor="#9fb4d6" stopOpacity={0} />
      </radialGradient>
      <radialGradient id={`disc-${id}`} cx="40%" cy="38%" r="70%">
        <stop offset="0%" stopColor="#fbfcff" />
        <stop offset="100%" stopColor="#c3cddf" />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill={`url(#sky-${id})`} />
    {Array.from({ length: 90 }).map((_, i) => {
      const x = (i * 467) % 1080, y = (i * 211) % Math.max(200, hz - 120), r = 1.1 + (i % 4) * 0.7;
      const tw = 0.3 + 0.6 * Math.abs(Math.sin(t * (0.5 + (i % 5) * 0.35) + i * 1.3));
      return <circle key={i} cx={x} cy={y} r={r} fill="#e8eeff" opacity={tw * (1 - (y / hz) * 0.7)} />;
    })}
    <circle cx={moon[0]} cy={moon[1]} r={440} fill={`url(#moon-${id})`} />
    <circle cx={moon[0]} cy={moon[1]} r={62} fill={`url(#disc-${id})`} />
    {[[-18, -12, 12], [16, 10, 9], [-6, 22, 7], [22, -20, 6]].map(([dx, dy, r], i) => <circle key={i} cx={moon[0] + dx} cy={moon[1] + dy} r={r} fill="#a8b2c6" opacity={0.45} />)}
    {[0, 1, 2].map((k) => {
      const cx = (((moon[0] - 520 + k * 430 + t * (9 + k * 4)) % 1700) + 1700) % 1700 - 300, cy = moon[1] - 70 + k * 75;
      return (
        <g key={k} opacity={0.8}>
          <ellipse cx={cx} cy={cy} rx={280 - k * 30} ry={24 + k * 6} fill="#0b1325" />
          <ellipse cx={cx - 24} cy={cy - 12} rx={240 - k * 30} ry={8} fill="#6a7a9a" opacity={0.35} />
        </g>
      );
    })}
    <rect x={0} y={hz - 180} width={1080} height={180} fill="#3e3c56" opacity={0.16} />
  </g>
);

// A Bundelkhand field by moonlight down to the horizon at hz: a tree line and huts (one window still
// lit), electricity poles with sagging wires, mustard rows running to the vanishing point, mustard
// plants in front with moonlit flowers, a dirt path with cart ruts, fireflies. t sways and drifts.
export const Fields: React.FC<{ hz: number; light?: number; id: string; t?: number }> = ({ hz, light = 0.2, id, t = 0 }) => {
  const ground = mixHex('#05070a', '#2e3218', light), row = mixHex('#0a0d09', '#4a4c1c', light), flower = mixHex('#2a2a10', '#d8c23a', Math.min(1, light + 0.2));
  const sil = '#04050a';
  return (
    <g>
      {Array.from({ length: 15 }).map((_, i) => {
        const x = -40 + i * 82 + ((i * 37) % 30), r = 30 + ((i * 53) % 44);
        if (x > 420 && x < 700) return null; // the way ahead stays open
        return <ellipse key={i} cx={x} cy={hz - r * 0.55} rx={r * 1.35} ry={r} fill={sil} />;
      })}
      {[[200, 60], [840, 80]].map(([x, h], i) => <rect key={`tr${i}`} x={x - 6} y={hz - h - 40} width={12} height={h + 40} fill={sil} />)}
      {[[320, true], [760, false]].map(([x, lit], i) => (
        <g key={`h${i}`}>
          <rect x={(x as number) - 40} y={hz - 46} width={80} height={46} fill={sil} />
          <path d={`M ${(x as number) - 56} ${hz - 44} L ${x} ${hz - 84} L ${(x as number) + 56} ${hz - 44} Z`} fill={sil} />
          {lit && <rect x={(x as number) - 10} y={hz - 34} width={14} height={14} fill="#ffb547" opacity={0.85 + 0.15 * Math.sin(t * 5)} />}
          {lit && <circle cx={(x as number) - 3} cy={hz - 27} r={34} fill="#ffb547" opacity={0.12} />}
        </g>
      ))}
      {[110, 460, 880].map((x, i) => <path key={`p${i}`} d={`M ${x} ${hz} V ${hz - 160} M ${x - 26} ${hz - 150} H ${x + 26}`} stroke={sil} strokeWidth={6} />)}
      <path d={`M 110 ${hz - 150} Q 285 ${hz - 118} 460 ${hz - 150} Q 670 ${hz - 116} 880 ${hz - 150} Q 990 ${hz - 130} 1100 ${hz - 145}`} stroke={sil} strokeWidth={2.5} fill="none" />
      <rect x={0} y={hz} width={1080} height={1920 - hz} fill={ground} />
      {Array.from({ length: 13 }).map((_, i) => <path key={`r${i}`} d={`M 540 ${hz} L ${-900 + i * 240} 1920`} stroke={row} strokeWidth={6 + Math.abs(i - 6) * 2.5} opacity={0.8} />)}
      {Array.from({ length: 80 }).map((_, i) => {
        const k = ((i * 37) % 100) / 100, y = hz + 14 + k * k * (1920 - hz), x = ((i * 211) % 1180) - 50, sc = 0.25 + k * 1.7;
        if (Math.abs(x - 540) < 60 + k * 330) return null; // keep the path clear
        const sway = Math.sin(t * 1.3 + i) * 3;
        return (
          <g key={`m${i}`} transform={`translate(${x} ${y}) scale(${sc})`}>
            <path d={`M 0 0 C 2 -40 ${sway} -80 ${sway} -112`} stroke={row} strokeWidth={4} fill="none" />
            <path d={`M 0 -50 l -18 -14 M 0 -70 l 16 -12`} stroke={row} strokeWidth={3} />
            {[[-10, -112], [8, -106], [0, -124], [-14, -98], [12, -94]].map(([fx, fy], j) => <circle key={j} cx={fx + sway} cy={fy} r={6} fill={flower} />)}
          </g>
        );
      })}
      <path d={`M 500 ${hz} L 580 ${hz} L 900 1920 L 180 1920 Z`} fill={mixHex('#0b0a09', '#4a3e30', light)} />
      {[-1, 1].map((sd) => <path key={`rt${sd}`} d={`M ${540 + sd * 12} ${hz} L ${540 + sd * 190} 1920`} stroke={mixHex('#050403', '#2a2218', light)} strokeWidth={16} />)}
      <path d={`M 500 ${hz} L 180 1920 M 580 ${hz} L 900 1920`} stroke={mixHex('#0b0a09', '#8a7a5e', light)} strokeWidth={4} opacity={0.6} />
      {Array.from({ length: 16 }).map((_, i) => {
        const x = (((i * 157 + noise2D(`${id}fx${i}`, t * 0.2, 0) * 140) % 1080) + 1080) % 1080;
        const y = hz + 50 + ((i * 89) % 760) + noise2D(`${id}fy${i}`, 0, t * 0.2) * 60;
        const on = Math.max(0, Math.sin(t * 2.1 + i * 1.7));
        return <g key={`f${i}`} opacity={on}><circle cx={x} cy={y} r={16} fill="#d8ff6a" opacity={0.18} /><circle cx={x} cy={y} r={3.5} fill="#eaff9a" /></g>;
      })}
      <FogBank t={t} y={hz + 40} id={`${id}f`} opacity={0.55} spread={90} />
    </g>
  );
};

// ---------- Hook ----------

// Down at the ground, in front of the utaara: the diya's flame standing straight up, the peepal behind.
// lean 0..1 bends the flame with no wind; glint lights the doll's sindoor eyes.
export const HookUtaara: React.FC<{ t: number; p: number; lean: number; glint: number }> = ({ t, p, lean, glint }) => (
  <Zoom z={1 + ease(p) * 0.35} cx={620} cy={1180 - ease(p) * 60}>
    <Black />
    <rect x={0} y={1180} width={1080} height={740} fill="#0d0a08" />
    <Peepal x={560} y={1150} s={1.3} t={t} id="hkp" light={0.12} />
    <FogBank t={t} y={1120} id="hkf" opacity={0.45} spread={120} />
    <Utaara x={540} y={1330} s={1.25} t={t} id="hku" light={0.75} lit={1} lean={lean} glint={glint} />
    <FogBank t={t + 7} y={1560} id="hkf2" opacity={0.3} spread={90} />
  </Zoom>
);

// Title: the peepal at the crossroads, wide, the moon in the mist, red thread on the trunk.
export const TitleBg: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g>
    <NightSky t={t} id="tt" moon={[760, 420]} />
    <rect x={0} y={1320} width={1080} height={600} fill="#07080a" />
    <g transform={`translate(540 1320) scale(${1 + ease(p) * 0.06}) translate(-540 -1320)`}>
      <Peepal x={540} y={1330} s={0.82} t={t} id="ttp" light={0.15} />
    </g>
    <FogBank t={t} y={1280} id="ttf" opacity={0.6} spread={130} />
  </g>
);

// ---------- Day ----------

// The wedding house by day: marigold strings over the door, a banner, haldi bowls, a dholak.
export const WeddingHouse: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g transform={`translate(540 1100) scale(${1 + ease(p) * 0.06}) translate(-540 -1100)`}>
    <rect width={1080} height={1920} fill="#e9cf9a" />
    <rect x={0} y={0} width={1080} height={420} fill="#a8c2d8" />
    <rect x={80} y={380} width={920} height={1100} fill="#d9b27a" />
    <rect x={80} y={380} width={920} height={60} fill="#b8864a" />
    <rect x={360} y={760} width={360} height={720} rx={10} fill="#6a3a1e" />
    <rect x={380} y={780} width={150} height={680} fill="#7a4626" />
    <rect x={550} y={780} width={150} height={680} fill="#7a4626" />
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={`M 80 ${470 + i * 18} Q 540 ${640 + i * 18} 1000 ${470 + i * 18}`} stroke={i % 2 ? '#f29a1a' : '#f2c21a'} strokeWidth={22} fill="none" strokeDasharray="4 18" strokeLinecap="round" />
    ))}
    {[200, 380, 700, 880].map((x, i) => <path key={i} d={`M ${x} 450 V ${600 + (i % 2) * 60}`} stroke="#f29a1a" strokeWidth={18} strokeDasharray="3 16" strokeLinecap="round" />)}
    <rect x={330} y={680} width={420} height={70} rx={8} fill="#c3303b" />
    <text x={540} y={732} textAnchor="middle" fontFamily={FONT.caption} fontWeight={800} fontSize={46} fill="#ffe7a8">शुभ विवाह</text>
    <rect x={0} y={1480} width={1080} height={440} fill="#c9a874" />
    {[[200, 1640], [430, 1700], [660, 1650]].map(([x, y], i) => (
      <g key={i}>
        <ellipse cx={x} cy={y} rx={110} ry={34} fill="#9aa1aa" />
        <ellipse cx={x} cy={y - 6} rx={84} ry={22} fill="#f2c21a" />
      </g>
    ))}
    <g transform="translate(880 1640) rotate(-10)">
      <rect x={-130} y={-60} width={260} height={120} rx={58} fill="#8a3a1e" />
      {[-90, -45, 0, 45, 90].map((x) => <path key={x} d={`M ${x} -58 L ${x + 20} 58`} stroke="#e8d8b8" strokeWidth={5} />)}
      <ellipse cx={-130} cy={0} rx={20} ry={60} fill="#d8c8a8" />
      <ellipse cx={130} cy={0} rx={20} ry={60} fill="#d8c8a8" />
    </g>
  </g>
);

// Ankit in his hostel room, phone to his ear, a half-packed bag on the bed, afternoon light.
export const CallBua: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill="#c8c0ae" />
    <rect x={620} y={300} width={360} height={520} fill="#e8f0f6" />
    <path d="M 800 300 V 820 M 620 560 H 980" stroke="#8a8270" strokeWidth={14} />
    <rect x={620} y={300} width={360} height={520} fill="none" stroke="#8a8270" strokeWidth={18} />
    <path d="M 620 820 L 1080 1240 V 1920 H 300 Z" fill="#fff6dc" opacity={0.25} />
    <rect x={0} y={1500} width={1080} height={420} fill="#5a4a3a" />
    <g transform="translate(820 1560)">
      <rect x={-170} y={-120} width={340} height={200} rx={30} fill="#2a3a5a" />
      <rect x={-60} y={-150} width={120} height={40} rx={14} fill="none" stroke="#1a2438" strokeWidth={12} />
    </g>
    <Ankit cx={430} cy={980} s={1.2} t={t} id="cb" look={0.3} />
    <rect x={22} y={1748} width={816} height={180} fill="#6a2a30" />
    {/* Phone at his ear, his hand coming up from below to hold it. */}
    <rect x={584} y={840} width={74} height={160} rx={14} fill="#14161c" transform="rotate(10 621 920)" />
    <Hand x={652} y={1090} rot={-8} s={0.72} skin="#b98463" line="#2a160e" sleeve="#6a2a30" spread={0.5} curl={0.7} />
  </g>
);

// ---------- The way home ----------

// The last bus pulling away on the highway, its tail lights shrinking; Ankit from behind with his bag.
export const Highway: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const q = ease(p), bw = 420 - q * 330, by = 1080 - q * 120;
  return (
    <g>
      <defs>
        <linearGradient id="hwBeam" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#eef2ff" stopOpacity={0.3} />
          <stop offset="100%" stopColor="#eef2ff" stopOpacity={0} />
        </linearGradient>
        <linearGradient id="hwSheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9fb4d6" stopOpacity={0} />
          <stop offset="35%" stopColor="#9fb4d6" stopOpacity={0.14} />
          <stop offset="70%" stopColor="#9fb4d6" stopOpacity={0} />
        </linearGradient>
      </defs>
      <NightSky t={t} id="hw" moon={[260, 380]} hz={960} />
      {/* Eucalyptus along both sides, shrinking toward the horizon; poles and a wire. */}
      {Array.from({ length: 7 }).map((_, i) => {
        const k = i / 7, y = 960 + k * k * 500, s = 0.25 + k * 1.2;
        return [-1, 1].map((sd) => {
          const x = 540 + sd * (90 + k * k * 640);
          return (
            <g key={`e${i}${sd}`} transform={`translate(${x} ${y}) scale(${s})`} fill="#04050a">
              <rect x={-7} y={-520} width={14} height={520} />
              <ellipse cx={sd * -20} cy={-520} rx={70} ry={110} />
              <ellipse cx={sd * 30} cy={-430} rx={50} ry={70} />
            </g>
          );
        });
      })}
      <rect x={0} y={960} width={1080} height={960} fill="#07090d" />
      <path d="M 500 960 L 580 960 L 1080 1920 L 0 1920 Z" fill="#16181e" />
      <path d="M 500 960 L 580 960 L 1080 1920 L 0 1920 Z" fill="url(#hwSheen)" />
      {[-1, 1].map((sd) => <path key={sd} d={`M ${540 + sd * 36} 960 L ${540 + sd * 520} 1920`} stroke="#c9c2a0" strokeWidth={6} opacity={0.45} />)}
      {Array.from({ length: 8 }).map((_, i) => { const k = i / 8, y = 980 + k * k * 940, h = 8 + k * 70; return <rect key={i} x={538 - k * 6} y={y} width={4 + k * 14} height={h} fill="#c9c2a0" opacity={0.6} />; })}
      {/* The village milestone at the roadside: रामपुरा 3. */}
      <g transform="translate(900 1420)">
        <rect x={-90} y={-60} width={180} height={230} fill="#cfd2d6" />
        <path d="M -90 -60 A 90 90 0 0 1 90 -60 Z" fill="#d8b22a" />
        <rect x={-90} y={-62} width={180} height={10} fill="#b8962a" />
        <text x={0} y={30} textAnchor="middle" fontFamily={FONT.caption} fontWeight={800} fontSize={40} fill="#14161c">रामपुरा</text>
        <text x={0} y={110} textAnchor="middle" fontFamily={FONT.caption} fontWeight={800} fontSize={64} fill="#14161c">3</text>
        <rect x={-90} y={-60} width={180} height={230} fill="#05070c" opacity={0.45} />
        <rect x={-100} y={170} width={200} height={20} fill="#2a2a30" />
      </g>
      <g opacity={1 - q * 0.3}>
        <rect x={540 - bw / 2} y={by - bw * 0.62} width={bw} height={bw * 0.62} rx={bw * 0.05} fill="#1c1e24" />
        <rect x={540 - bw / 2 + bw * 0.1} y={by - bw * 0.56} width={bw * 0.8} height={bw * 0.2} fill="#2a2f3a" />
        {[-1, 1].map((sd) => (
          <g key={sd}>
            <circle cx={540 + sd * bw * 0.38} cy={by - bw * 0.14} r={bw * 0.05} fill="#ff2a2a" />
            <circle cx={540 + sd * bw * 0.38} cy={by - bw * 0.14} r={bw * 0.25} fill="#ff2a2a" opacity={0.18} />
          </g>
        ))}
      </g>
      <FogBank t={t} y={980} id="hwf" opacity={0.5} spread={100} />
      {/* Ankit from behind: head, shoulders, a bag on one shoulder; his phone torch thrown up the road. */}
      <path d="M 400 1640 L 380 1080 L 700 1080 Z" fill="url(#hwBeam)" />
      <ellipse cx={540} cy={1130} rx={170} ry={40} fill="#eef2ff" opacity={0.12} />
      <path d="M -20 1920 C 0 1700 120 1610 250 1600 C 380 1610 500 1700 520 1920 Z" fill="#1e1018" />
      <path d="M -20 1920 C 0 1700 120 1610 250 1600" stroke="#3e4a66" strokeWidth={6} fill="none" />
      <ellipse cx={250} cy={1480} rx={110} ry={130} fill="#08060a" />
      <path d="M 150 1420 C 160 1380 200 1356 250 1352" stroke="#4a5a7a" strokeWidth={6} fill="none" />
      <path d="M 60 1700 L 140 1610 L 170 1630 L 100 1720 Z" fill="#2a3a5a" />
      <rect x={20} y={1700} width={150} height={220} rx={30} fill="#2a3a5a" />
      <circle cx={400} cy={1640} r={10} fill="#ffffff" />
      <circle cx={400} cy={1640} r={36} fill="#ffffff" opacity={0.2} />
    </g>
  );
};

// Wide: the path through the mustard fields, the crossroads peepal far off in the fog, a small
// figure walking with a phone torch.
export const FieldWide: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g>
    <defs>
      <linearGradient id="fwBeam" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0%" stopColor="#eef2ff" stopOpacity={0.35} />
        <stop offset="100%" stopColor="#eef2ff" stopOpacity={0} />
      </linearGradient>
    </defs>
    <NightSky t={t} id="fw" moon={[860, 300]} />
    <Peepal x={560} y={1010} s={0.42} t={t} id="fwp" light={0.1} />
    <Fields t={t} hz={1000} id="fw" light={0.22} />
    <FogBank t={t} y={1000} id="fwf" opacity={0.65} spread={110} />
    <g transform={`translate(${540 + Math.sin(t * 7) * 2} ${1620 - ease(p) * 260}) scale(${1 - ease(p) * 0.35})`}>
      <path d="M -20 -40 L -200 -560 L 160 -560 Z" fill="url(#fwBeam)" />
      <ellipse cx={-20} cy={-470} rx={130} ry={34} fill="#eef2ff" opacity={0.12} />
      <ellipse cx={0} cy={-150} rx={30} ry={34} fill="#05060a" />
      <path d="M -50 -110 L 50 -110 L 40 20 L -40 20 Z" fill="#05060a" />
      <path d="M 30 -170 C 34 -150 50 -120 50 -110 L 50 20" stroke="#4a5a7a" strokeWidth={4} fill="none" />
      <path d="M -30 20 L -40 120 M 30 20 L 40 120" stroke="#05060a" strokeWidth={22} />
      <circle cx={-20} cy={-40} r={7} fill="#ffffff" />
    </g>
  </g>
);

// The peepal close: kalawa, bells (one swinging by itself), the utaara small at its foot, glowing.
export const PeepalNear: React.FC<{ t: number; swing: number; p: number }> = ({ t, swing, p }) => (
  <g>
    <NightSky t={t} id="pn" moon={[180, 300]} />
    <rect x={0} y={1440} width={1080} height={480} fill="#0a0908" />
    <g transform={`translate(540 1400) scale(${1 + ease(p) * 0.08}) translate(-540 -1400)`}>
      <Peepal x={540} y={1460} s={1.05} t={t} id="pnp" light={0.3} swing={swing} />
      <Utaara x={560} y={1560} s={0.42} t={t} id="pnu" light={0.6} lit={1} />
    </g>
    <FogBank t={t} y={1420} id="pnf" opacity={0.5} spread={110} />
  </g>
);

// The utaara, close. focus: 0 the whole of it, 1 the pot and lemons, 2 the doll, 3 the doll's hair.
export const UtaaraClose: React.FC<{ t: number; focus: number }> = ({ t, focus }) => {
  const T = [[540, 1250, 1.0], [470, 1240, 1.6], [750, 1140, 2.4], [755, 1105, 3.4]];
  const i = Math.min(2, Math.floor(focus)), f = ease(focus - i);
  const [x0, y0, z0] = T[i], [x1, y1, z1] = T[Math.min(3, i + 1)];
  return (
    <Zoom z={z0 + (z1 - z0) * f} cx={x0 + (x1 - x0) * f} cy={y0 + (y1 - y0) * f}>
      <Black />
      <rect x={0} y={1100} width={1080} height={820} fill="#0d0a08" />
      <rect x={0} y={0} width={1080} height={1100} fill="#08080a" />
      <path d="M 300 1100 C 330 800 360 500 380 0 L 700 0 C 720 500 750 800 780 1100 Z" fill="#120e0c" />
      <Utaara x={560} y={1260} s={1.3} t={t} id="ucu" light={0.85} lit={1} glint={focus > 2.5 ? 1 : 0} />
    </Zoom>
  );
};

// Walking past it: his feet in rubber chappals, at the edge of the sindoor ring.
export const WalkPast: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const step = Math.sin(t * 6);
  return (
    <g>
      <Black />
      <rect x={0} y={1000} width={1080} height={920} fill="#100c09" />
      <g transform={`translate(${200 - ease(p) * 120} 0)`}>
        <Utaara x={700} y={1250} s={1.05} t={t} id="wpu" light={0.75} lit={1} />
      </g>
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${300 + sd * 90} ${1600 - (sd * step > 0 ? 40 : 0)})`}>
          <rect x={-40} y={-360} width={80} height={330} rx={30} fill="#1a1e2a" />
          <path d="M -48 -40 C -60 30 -20 70 40 76 C 90 76 100 40 70 10 L 40 -40 Z" fill="#9a6a4e" />
          <path d="M -54 30 C -50 90 50 100 96 70" stroke="#2a3a6a" strokeWidth={22} fill="none" />
        </g>
      ))}
    </g>
  );
};

// His hand, the phone ringing in it: "माँ" on the screen, the torch light jumping on the ground.
// live = the call is picked up: no buzz, only the red end button, `sub` shows the call timer.
export const PhoneRing: React.FC<{ t: number; name?: string; sub?: string; live?: boolean }> = ({ t, name = 'माँ', sub = 'इनकमिंग कॉल…', live = false }) => {
  const jx = live ? 0 : noise2D('prj', t * 40, 0) * 10;
  return (
    <g>
      <Black />
      <ellipse cx={600} cy={1700} rx={500} ry={160} fill="#e8eef8" opacity={0.12} />
      <Hand x={540 + jx} y={1520} rot={-8} s={1.5} skin="#b98463" sleeve="#6a2a30" spread={1.3} curl={0.2} />
      <g transform={`translate(${540 + jx} 960) rotate(-8)`}>
        <rect x={-210} y={-400} width={420} height={800} rx={50} fill="#0e1015" stroke="#2a2e38" strokeWidth={8} />
        <rect x={-190} y={-370} width={380} height={740} rx={36} fill="#14203a" />
        <circle cx={0} cy={-120} r={110} fill="#2a3a5a" />
        <text x={0} y={-90} textAnchor="middle" fontFamily={FONT.caption} fontWeight={800} fontSize={90} fill="#ffffff">{name}</text>
        <text x={0} y={60} textAnchor="middle" fontFamily={FONT.caption} fontWeight={800} fontSize={40} fill="#9fb0cf">{sub}</text>
        {live ? <circle cx={0} cy={250} r={52} fill="#d93b3b" /> : (
          <>
            <circle cx={-100} cy={250} r={52} fill="#d93b3b" />
            <circle cx={100} cy={250} r={52 + 6 * Math.sin(t * 9)} fill="#2fb36a" />
          </>
        )}
        {/* His thumb over the edge. */}
        <rect x={-236} y={60} width={50} height={150} rx={25} fill="#b98463" transform="rotate(-20 -211 135)" />
      </g>
    </g>
  );
};

// The kick: his chappal catches the pot; p 0..1 = pot breaking, lemons rolling, the diya tipping out.
export const Kick: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g>
    <Black />
    <rect x={0} y={1000} width={1080} height={920} fill="#100c09" />
    <Utaara x={560} y={1250} s={1.25} t={t} id="kku" light={0.75} lit={1} broken={p} />
    <g transform={`translate(${-60 + ease(Math.min(1, p * 2)) * 220} ${1180}) rotate(${-18 + p * 10})`}>
      <rect x={-60} y={-420} width={110} height={400} rx={40} fill="#1a1e2a" />
      <path d="M -70 -40 C -90 40 -30 90 60 96 C 130 96 150 50 100 10 L 60 -40 Z" fill="#9a6a4e" />
      <path d="M -76 40 C -70 110 80 120 140 86" stroke="#2a3a6a" strokeWidth={26} fill="none" />
    </g>
  </g>
);

// Dark: the broken utaara barely there, smoke curling up from the dead diya.
export const DarkCross: React.FC<{ t: number; smoke: number }> = ({ t, smoke }) => (
  <g>
    <Black />
    <g opacity={0.35}><Utaara x={560} y={1250} s={1.25} t={t} id="dcu" light={0.12} lit={0} broken={1} /></g>
    <Smoke x={620} y={1360} t={t} amount={smoke} id="dcs" s={1.4} />
  </g>
);

// Looking up into the peepal from under it: branches, bells, and for a moment a red chunri hanging
// from high in the canopy, slipping away into the leaves. glimpse 0..1.
export const Canopy: React.FC<{ t: number; glimpse: number }> = ({ t, glimpse }) => {
  const g = ease(glimpse);
  return (
    <g>
      <rect width={1080} height={1920} fill="#0b1018" />
      <circle cx={760} cy={520} r={260} fill="#1d2636" opacity={0.6} />
      <g transform="translate(540 2350) scale(1.5)">
        <Peepal x={0} y={0} s={1} t={t} id="cnp" light={0.08} />
      </g>
      {glimpse > 0 && (
        <g transform={`translate(${620 + g * 60} ${300 - g * 420})`} opacity={1 - g * 0.4}>
          <path d="M -40 0 C -60 160 -20 320 -50 520 L 40 520 C 70 320 40 160 50 0 Z" fill={RED} />
          <path d="M -50 520 L 40 520" stroke={GOLD} strokeWidth={10} />
          <path d={`M 40 520 q 10 30 ${-10 + Math.sin(t * 3) * 10} 60`} stroke={GOLD} strokeWidth={4} fill="none" />
        </g>
      )}
      <rect width={1080} height={1920} fill="#000" opacity={0.3} />
    </g>
  );
};

// Walking fast toward the camera down the field path, lit from below by his own phone torch.
export const PathWalk: React.FC<{ t: number; look: number; stop: number }> = ({ t, look, stop }) => {
  const bob = Math.abs(Math.sin(t * 6)) * 14 * (1 - stop);
  return (
    <g>
      <NightSky t={t} id="pw" moon={[860, 280]} />
      <Fields t={t} hz={900} id="pw" light={0.1} />
      <FogBank t={t} y={950} id="pwf" opacity={0.6} spread={120} />
      <g transform={`translate(0 ${bob})`}>
        <Ankit cx={540} cy={1060} s={1.15} t={t} id="pwa" pal="phone" eyes="wide" look={look} />
        <rect x={149} y={1795} width={782} height={140} fill="#1e1018" />
      </g>
      <ellipse cx={540} cy={1250} rx={340} ry={260} fill="#d8e2ff" opacity={0.08} />
    </g>
  );
};

// Looking back down the path: nobody. Only fog… and red footprints, one after another, walking up
// toward the camera out of nothing. prints 0..1.
export const PathBehind: React.FC<{ t: number; prints: number }> = ({ t, prints }) => {
  const n = Math.floor(prints * 7);
  return (
    <g>
      <NightSky t={t} id="pb" moon={[220, 300]} />
      <Fields t={t} hz={900} id="pb" light={0.12} />
      <FogBank t={t} y={940} id="pbf" opacity={0.7} spread={140} />
      <path d="M 540 1100 L 300 1920 L 780 1920 Z" fill="#e8eef8" opacity={0.07} />
      {Array.from({ length: n }).map((_, i) => {
        const k = i / 7, y = 1000 + k * k * 860, s = 0.35 + k * 0.9, x = 540 + (i % 2 ? 26 : -26) * s;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`} fill="#b3121b" opacity={0.85}>
            <ellipse cx={0} cy={10} rx={18} ry={32} />
            <ellipse cx={-2} cy={-28} rx={14} ry={13} />
            {[[-13, -50, 6], [-3, -54, 5], [6, -52, 5], [13, -46, 4], [18, -38, 4]].map(([tx, ty, r], j) => <circle key={j} cx={tx} cy={ty} r={r} />)}
          </g>
        );
      })}
    </g>
  );
};

// The house door from inside, bolted shut behind him. bolt 1 open → 0 shut.
export const DoorKundi: React.FC<{ t: number; bolt: number; shake: number }> = ({ t, bolt, shake }) => (
  <g transform="translate(540 1067) scale(1.35) translate(-540 -1067)">
    <Door t={t} under={0} crack={0} bolt={bolt} moon={0.18} shake={shake} since={0.3} />
  </g>
);

// Dadi in the dark courtyard, holding up her lantern, looking down at his feet. down 0..1.
export const DadiLantern: React.FC<{ t: number; talk: number; down: number; z?: number }> = ({ t, talk, down, z = 1 }) => (
  <g transform={`translate(540 980) scale(${z}) translate(-540 -980)`}>
    <rect width={1080} height={1920} fill="#07060a" />
    <rect x={0} y={1500} width={1080} height={420} fill="#120d09" />
    <Dadi cx={560} cy={880} s={1.25} t={t} id="dl" talk={talk} down={down} />
  </g>
);

// His feet in the lantern light: sindoor smeared over his toes and the edges of his soles.
export const FeetSindoor: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill="#0b0806" />
    <ellipse cx={540} cy={1100} rx={620} ry={520} fill={AMBER} opacity={0.12 + 0.03 * noise2D('fsl', t * 5, 0)} />
    {[-1, 1].map((sd) => (
      <g key={sd} transform={`translate(${540 + sd * 170} 1120) scale(${sd} 1)`}>
        <rect x={-70} y={-760} width={140} height={600} rx={50} fill="#1a1e2a" />
        <path d="M -90 -180 C -110 -40 -70 160 0 220 C 70 240 110 200 110 120 C 110 0 90 -120 70 -180 Z" fill="#9a6a4e" />
        <path d="M -100 120 C -90 250 110 260 130 140" stroke="#2a3a6a" strokeWidth={26} fill="none" />
        {[[-60, 210, 20], [-24, 236, 18], [12, 244, 16], [46, 236, 14], [76, 220, 12]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#a87a5e" />)}
        <path d="M -80 160 C -60 250 60 270 110 200 C 90 240 -20 250 -80 160 Z" fill={SINDOOR} opacity={0.9} />
        {[[-60, 214], [-24, 240], [12, 248]].map(([x, y], i) => <circle key={`s${i}`} cx={x} cy={y} r={14} fill={SINDOOR} opacity={0.85} />)}
      </g>
    ))}
    <ellipse cx={540} cy={1500} rx={420} ry={60} fill={SINDOOR} opacity={0.25} />
  </g>
);

// Asleep on the charpai in the dark, moonlight from the window across his face.
export const SleepAnkit: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g transform={`translate(540 1000) scale(${1 + ease(p) * 0.3}) translate(-540 -1000)`}>
    <rect width={1080} height={1920} fill="#05070c" />
    <rect x={640} y={240} width={300} height={380} fill="#16203a" />
    <path d="M 790 240 V 620 M 640 430 H 940" stroke="#05070c" strokeWidth={14} />
    <path d="M 640 620 L 940 620 L 760 1500 L 120 1500 Z" fill="#9fb4d6" opacity={0.06} />
    <rect x={60} y={1060} width={960} height={460} rx={24} fill="#2a1f16" />
    {Array.from({ length: 20 }).map((_, i) => <path key={i} d={`M ${80 + i * 48} 1080 L ${120 + i * 48} 1500`} stroke="#4a3a28" strokeWidth={3} opacity={0.5} />)}
    <ellipse cx={360} cy={1060} rx={220} ry={90} fill="#3a4258" />
    <g transform="translate(360 1010) rotate(-90)">
      <Ankit cx={0} cy={0} s={0.82} t={t} id="sla" pal="phone" eyes="closed" shadow={0.55} />
    </g>
    <path d="M 420 1040 C 600 960 860 1000 1000 1060 L 1000 1520 L 420 1520 Z" fill="#1a2234" />
  </g>
);

// Awake, standing under the peepal at night: barefoot, the cold, the fog.
export const WakePeepal: React.FC<{ t: number; p: number; look: number }> = ({ t, p, look }) => (
  <g>
    <NightSky t={t} id="wk" moon={[880, 260]} top="#03050a" bottom="#121a2a" />
    <g transform={`translate(540 1200) scale(${1 + ease(p) * 0.08}) translate(-540 -1200)`}>
      <g transform="translate(540 2600) scale(1.9)"><Peepal x={0} y={0} s={1} t={t} id="wkp" light={0.12} /></g>
      <Ankit cx={540} cy={1060} s={1.2} t={t} id="wka" pal="phone" eyes="wide" look={look} />
      <rect x={132} y={1826} width={816} height={120} fill="#1e1018" />
    </g>
    <FogBank t={t} y={1500} id="wkf" opacity={0.55} spread={160} />
  </g>
);

// His bare feet in the cold mud, under the peepal.
export const BareFeet: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill="#090b0e" />
    <ellipse cx={540} cy={1300} rx={560} ry={300} fill="#1a2234" opacity={0.5} />
    {[-1, 1].map((sd) => (
      <g key={sd} transform={`translate(${540 + sd * 180} 1200) scale(${sd} 1)`}>
        <rect x={-70} y={-900} width={140} height={720} rx={50} fill="#14161e" />
        <path d="M -90 -200 C -110 -60 -70 140 0 200 C 70 220 110 180 110 100 C 110 -20 90 -140 70 -200 Z" fill="#6a5a5a" />
        {[[-60, 190, 20], [-24, 216, 18], [12, 224, 16], [46, 216, 14], [76, 200, 12]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#6a5a5a" />)}
        <path d="M -100 120 C -60 230 80 250 120 160 L 130 260 L -110 260 Z" fill="#1e140c" />
      </g>
    ))}
    <FogBank t={t} y={1500} id="bff" opacity={0.4} spread={120} />
  </g>
);

// The red chunri tied around his wrist, running off around the trunk into the dark; p pans along it.
// tug 0..1 = something at the other end pulls it taut.
export const ChunriWrist: React.FC<{ t: number; p: number; tug: number }> = ({ t, p, tug }) => {
  const q = ease(Math.max(0, (p - 0.3) / 0.7)) * 0.75, jerk = tug * 30;
  return (
    <g>
      <rect width={1080} height={1920} fill="#05070c" />
      <g transform={`translate(${-q * 700} 0)`}>
        <path d="M 760 0 C 740 500 760 1400 780 1920 L 1300 1920 C 1280 1400 1260 500 1280 0 Z" fill="#14110e" />
        {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M ${780 + i * 80} 0 C ${770 + i * 80} 700 ${790 + i * 80} 1300 ${800 + i * 80} 1920`} stroke="#0a0806" strokeWidth={10} opacity={0.6} />)}
        <path d={`M 360 ${1080 + jerk} C 520 ${1060 + jerk} 640 ${1000 + jerk * 0.5} 760 960 C 960 900 1200 980 1500 1020 C 1700 1050 1800 1100 1900 1080`} stroke={RED} strokeWidth={46} fill="none" strokeLinecap="round" />
        <path d={`M 360 ${1080 + jerk} C 520 ${1060 + jerk} 640 ${1000 + jerk * 0.5} 760 960 C 960 900 1200 980 1500 1020`} stroke={GOLD} strokeWidth={6} fill="none" strokeDasharray="4 22" opacity={0.7} />
        <g transform={`translate(0 ${jerk})`}>
          <Hand x={300} y={1120} rot={-100} s={1.3} skin="#7a6a6a" line="#1b1410" sleeve="#1e1018" spread={0.9} curl={0.2} />
          <rect x={300} y={1040} width={90} height={110} rx={20} fill={RED} />
          <path d="M 300 1060 L 390 1130 M 300 1130 L 390 1060" stroke="#6a0a10" strokeWidth={8} />
        </g>
      </g>
      <defs>
        <linearGradient id="cwDark" x1="0" y1="0" x2="1" y2="0">
          <stop offset="50%" stopColor="#000" stopOpacity={0} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.95} />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#cwDark)" />
    </g>
  );
};

// From above: the peepal's trunk, the mud around it, and a full circle of footprints — his, and small
// alta-red ones beside them. rise 0..1 pulls the camera up.
export const PrintCircle: React.FC<{ t: number; rise: number; arc: number }> = ({ t, rise, arc }) => (
  <g transform={`translate(540 980) scale(${1.25 - ease(rise) * 0.3}) translate(-540 -980)`}>
    <rect width={1080} height={1920} fill="#2a241c" />
    {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={(i * 197) % 1080} cy={(i * 331) % 1920} r={8 + (i % 5) * 6} fill="#221d16" />)}
    <PrintRing cx={540} cy={980} rx={360} ry={360} n={18} light={0.55} arc={arc} />
    <circle cx={540} cy={980} r={190} fill="#1a1410" />
    {Array.from({ length: 8 }).map((_, i) => { const a = (i / 8) * Math.PI * 2; return <path key={i} d={`M ${540 + Math.cos(a) * 170} ${980 + Math.sin(a) * 170} q ${Math.cos(a + 0.4) * 60} ${Math.sin(a + 0.4) * 60} ${Math.cos(a) * 130} ${Math.sin(a) * 130}`} stroke="#1a1410" strokeWidth={30} fill="none" strokeLinecap="round" />; })}
    {Array.from({ length: 6 }).map((_, i) => <circle key={`k${i}`} cx={540} cy={980} r={110 + i * 10} fill="none" stroke={RED} strokeWidth={4} opacity={0.7} />)}
    <ellipse cx={540} cy={980} rx={520} ry={520} fill="none" stroke="#000" strokeWidth={260} opacity={0.5} />
  </g>
);

// His face as he turns, slowly, to look over his shoulder. p 0..1.
export const TurnAnkit: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g>
    <rect width={1080} height={1920} fill="#04060a" />
    <Ankit cx={600} cy={1000} s={1.4} t={t} id="ta" pal="phone" eyes="wide" look={-ease(p)} tilt={-ease(p) * 10} />
    <rect x={124} y={1890} width={952} height={40} fill="#1e1018" />
    <rect width={1080} height={1920} fill="#04060a" opacity={0.15} />
  </g>
);

// ⚡ Right behind him: the red ghoonghat, a hennaed hand reaching for his shoulder.
export const GhoonghatJump: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g>
    <Black />
    <Ghoonghat cx={540 + noise2D('gjx', t * 20, 0) * 14} cy={760} s={2.3 + ease(p) * 0.3} t={t} id="gj" light={0.85} hand />
  </g>
);

// End card backdrop: the peepal faint in the dark, a red thread across.
export const EndBg: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <Black />
    <g opacity={0.28}><Peepal x={540} y={1960} s={1.0} t={t} id="ebp" light={0.1} /></g>
    <FogBank t={t} y={1800} id="ebf" opacity={0.4} spread={120} />
  </g>
);
