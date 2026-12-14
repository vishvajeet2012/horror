// Story 11 ("कुंडी मत खोलना") scene art. 1080x1920 SVG, night only.
// Palette: deep brown-black night, warm lantern amber on humans, cold moon-blue only from OUTSIDE (door gap,
// window gap). The thing under Maa's rajai is grey, never shown with a face.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { Lantern } from './ut';

export const S11_AMBER = '#E8A33D';
export const S11_MOON = '#8fb0d8';
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const nz = (k: string, t: number) => noise2D(k, t, 0);

// ---------- the iron chain-kundi on the inside of the front door ----------
const Kundi: React.FC<{ x: number; y: number; swing: number; taut: number; gap: number }> = ({ x, y, swing, taut, gap }) => {
  // staple ring on the right leaf, chain from the left leaf; taut = chain pulled straight by the door opening
  const rx = x + 70 + gap;
  const sag = lerp(46, 4, taut);
  const mx = (x + rx) / 2 + swing * 0.6;
  return (
    <g>
      <rect x={x - 26} y={y - 34} width={30} height={68} rx={5} fill="#1b1512" stroke="#4a3d33" strokeWidth={3} />
      <circle cx={rx} cy={y} r={20} fill="none" stroke="#5b4c40" strokeWidth={9} />
      <rect x={rx + 10} y={y - 30} width={26} height={60} rx={5} fill="#1b1512" stroke="#4a3d33" strokeWidth={3} />
      <path d={`M ${x} ${y} Q ${mx} ${y + sag} ${rx - 14} ${y + 4}`} stroke="#6b5a4b" strokeWidth={11} strokeDasharray="16 7" fill="none" strokeLinecap="round" />
      <path d={`M ${x} ${y} Q ${mx} ${y + sag} ${rx - 14} ${y + 4}`} stroke="#a08a70" strokeWidth={3} strokeDasharray="10 13" fill="none" opacity={0.45} />
    </g>
  );
};

// Munna's two hands gripping the chain (warm, half lit)
const GripHands: React.FC<{ x: number; y: number; shake: number; lit: number }> = ({ x, y, shake, lit }) => (
  <g transform={`translate(${x + shake} ${y})`}>
    {[-1, 1].map((sd) => (
      <g key={sd} transform={`translate(${sd * 58} 0) scale(${sd} 1)`}>
        <path d="M -40 260 C -46 160 -40 80 -20 40 L 30 40 C 44 90 46 170 40 260 Z" fill="#3a2518" />
        <path d="M -34 60 C -40 10 -20 -22 8 -24 C 36 -26 50 -4 46 34 C 44 62 18 74 -6 70 C -22 68 -30 66 -34 60 Z" fill="#7a5034" stroke={S11_AMBER} strokeOpacity={0.35 * lit} strokeWidth={3} />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M ${-22 + i * 17} -14 q 4 -16 12 -14`} stroke="#4a2e1d" strokeWidth={5} fill="none" strokeLinecap="round" />
        ))}
      </g>
    ))}
  </g>
);

export const S11DoorScene: React.FC<{
  t: number;
  rattle?: number; // 0..1 chain + leaves shake
  crack?: number; // 0..1 the right leaf pulled open against the chain
  hands?: number; // Munna's hands on the chain
  feet?: number; // two feet shadows in the moon strip under the door (real Maa)
  lit?: number;
  dim?: number;
}> = ({ t, rattle = 0, crack = 0, hands = 0, feet = 0, lit = 0.75, dim = 0 }) => {
  const jit = rattle * 5 * Math.sin(t * 47);
  const swing = rattle * 26 * Math.sin(t * 31);
  const gap = 70 * c01(crack);
  const fl = lit * (0.85 + 0.15 * nz('s11d', t * 5));
  return (
    <g>
      <rect width={1080} height={1920} fill="#060405" />
      <defs>
        <radialGradient id="s11d-l" cx={250} cy={1560} r={1100} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={S11_AMBER} stopOpacity={0.42 * fl} />
          <stop offset="100%" stopColor="#060405" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="s11d-moon" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={S11_MOON} stopOpacity={0.9} />
          <stop offset="100%" stopColor={S11_MOON} stopOpacity={0} />
        </linearGradient>
      </defs>
      {/* mud wall */}
      <rect width={1080} height={1920} fill="#1a110b" />
      <rect width={1080} height={1920} fill="url(#s11d-l)" />
      {/* door frame */}
      <rect x={250} y={380} width={580} height={1150} fill="#0d0806" />
      {/* outside, seen through the gap between the leaves */}
      <rect x={538} y={400} width={4 + gap} height={1110} fill="#0b1422" />
      <rect x={538} y={400} width={4 + gap} height={1110} fill={S11_MOON} opacity={0.12 + 0.25 * crack} />
      {/* left leaf */}
      <g transform={`translate(${jit} 0)`}>
        <rect x={272} y={400} width={266} height={1110} fill="#2b1b10" stroke="#3d2716" strokeWidth={6} />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={272 + i * 66} y1={400} x2={272 + i * 66} y2={1510} stroke="#1c120a" strokeWidth={4} />)}
        {[560, 960, 1360].map((yy) => <rect key={yy} x={272} y={yy} width={266} height={22} fill="#20150d" />)}
        {Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={300 + (i % 3) * 90} cy={600 + Math.floor(i / 3) * 400} r={7} fill="#4c3b2c" />)}
      </g>
      {/* right leaf (opens against the chain) */}
      <g transform={`translate(${gap - jit} 0)`}>
        <rect x={542} y={400} width={266} height={1110} fill="#2a1a0f" stroke="#3d2716" strokeWidth={6} />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={608 + i * 66} y1={400} x2={608 + i * 66} y2={1510} stroke="#1c120a" strokeWidth={4} />)}
        {[560, 960, 1360].map((yy) => <rect key={yy} x={542} y={yy} width={266} height={22} fill="#20150d" />)}
        {Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={600 + (i % 3) * 90} cy={600 + Math.floor(i / 3) * 400} r={7} fill="#4c3b2c" />)}
      </g>
      <Kundi x={500} y={930} swing={swing} taut={c01(crack * 3)} gap={gap} />
      {/* moon strip under the door, with the feet of whoever stands outside */}
      <rect x={272} y={1506} width={536 + gap} height={10} fill={S11_MOON} opacity={0.75} />
      <rect x={272} y={1514} width={536 + gap} height={90} fill="url(#s11d-moon)" opacity={0.18} />
      {feet > 0.01 && (
        <g opacity={c01(feet)}>
          <rect x={455} y={1504} width={60} height={14} fill="#050304" />
          <rect x={565} y={1504} width={60} height={14} fill="#050304" />
        </g>
      )}
      {/* floor */}
      <rect y={1530} width={1080} height={390} fill="#0c0806" />
      <Lantern x={150} y={1620} s={0.9} t={t} id="s11dl" lit={fl} />
      {hands > 0.01 && (
        <g opacity={c01(hands)} transform={`translate(0 ${lerp(220, 0, c01(hands))})`}>
          <GripHands x={548} y={960} shake={rattle * 7 * Math.sin(t * 53)} lit={fl} />
        </g>
      )}
      {dim > 0 && <rect width={1080} height={1920} fill="#000" opacity={dim} />}
    </g>
  );
};

// ---------- the back window: wooden shutters tied shut with Maa's dupatta ----------
export const S11WindowScene: React.FC<{
  t: number;
  rattle?: number;
  twitch?: number; // one jerk of the knot (tension beat)
  fingers?: number; // a woman's fingers with glass bangles curl into the gap (real Maa, from outside)
  lit?: number;
}> = ({ t, rattle = 0, twitch = 0, fingers = 0, lit = 0.6 }) => {
  const shake = rattle * 4 * Math.sin(t * 43) + 10 * Math.sin(c01(twitch) * Math.PI);
  const gap = 18 + 10 * rattle * Math.abs(Math.sin(t * 21)) + 14 * Math.sin(c01(twitch) * Math.PI);
  const fl = lit * (0.85 + 0.15 * nz('s11w', t * 5));
  const fy = 860;
  return (
    <g>
      <defs>
        <radialGradient id="s11w-l" cx={140} cy={1700} r={1300} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={S11_AMBER} stopOpacity={0.38 * fl} />
          <stop offset="100%" stopColor="#060405" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="#170f0a" />
      <rect width={1080} height={1920} fill="url(#s11w-l)" />
      {/* recess */}
      <rect x={150} y={420} width={780} height={1060} fill="#0b0705" />
      {/* the night through the gap */}
      <rect x={540 - gap / 2} y={440} width={gap} height={1020} fill="#0d1726" />
      <rect x={540 - gap / 2} y={440} width={gap} height={1020} fill={S11_MOON} opacity={0.22} />
      {/* shutters */}
      <g transform={`translate(${-shake} 0)`}>
        <rect x={170} y={440} width={370 - gap / 2} height={1020} fill="#2c1b10" stroke="#3e2817" strokeWidth={6} />
        {[0, 1, 2].map((i) => <rect key={i} x={200} y={480 + i * 330} width={310 - gap / 2} height={280} fill="none" stroke="#1c120a" strokeWidth={6} />)}
        <circle cx={510 - gap / 2} cy={950} r={16} fill="none" stroke="#5b4c40" strokeWidth={7} />
      </g>
      <g transform={`translate(${shake} 0)`}>
        <rect x={540 + gap / 2} y={440} width={370 - gap / 2} height={1020} fill="#2b1a0f" stroke="#3e2817" strokeWidth={6} />
        {[0, 1, 2].map((i) => <rect key={i} x={570 + gap / 2} y={480 + i * 330} width={310 - gap / 2} height={280} fill="none" stroke="#1c120a" strokeWidth={6} />)}
        <circle cx={570 + gap / 2} cy={950} r={16} fill="none" stroke="#5b4c40" strokeWidth={7} />
      </g>
      {/* outside fingers curling into the gap: an ordinary woman's hand, glass bangles (Maa) */}
      {fingers > 0.01 && (
        <g opacity={c01(fingers * 2)}>
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={`M ${540 + gap / 2 + 4 + shake} ${fy + i * 44} q ${-44 * c01(fingers)} 2 ${-60 * c01(fingers)} 26`}
              stroke="#6a4630"
              strokeWidth={26}
              strokeLinecap="round"
              fill="none"
            />
          ))}
          <path d={`M ${540 + gap / 2 + 4 + shake} ${fy + 150} l 0 40`} stroke="#b3121b" strokeWidth={7} opacity={0.7} />
          <path d={`M ${540 + gap / 2 + 4 + shake} ${fy + 150} l 0 40`} stroke="#1d6b3a" strokeWidth={4} opacity={0.7} transform="translate(8 0)" />
        </g>
      )}
      {/* broken latch hanging */}
      <path d="M 610 760 l 40 60" stroke="#4a3d33" strokeWidth={8} strokeLinecap="round" />
      {/* Maa's dupatta: wound through both handles, knotted */}
      <g>
        <path d={`M ${510 - gap / 2 - shake} 950 C 520 ${900 - 10 * rattle} 560 ${900 - 10 * rattle} ${570 + gap / 2 + shake} 950 C 560 ${1000 + 8 * rattle} 520 ${1000 + 8 * rattle} ${510 - gap / 2 - shake} 950 Z`} fill="none" stroke="#7d3a4e" strokeWidth={20} />
        <circle cx={540} cy={952} r={26} fill="#6a2e40" />
        <path d={`M 530 970 C 520 1060 ${500 + 20 * Math.sin(t * 1.3)} 1140 ${510 + 24 * Math.sin(t * 1.1)} 1220`} stroke="#7d3a4e" strokeWidth={24} fill="none" strokeLinecap="round" />
        <path d={`M 552 970 C 570 1050 ${590 + 16 * Math.sin(t * 1.2 + 1)} 1110 ${578 + 20 * Math.sin(t * 1.4)} 1180`} stroke="#6a2e40" strokeWidth={20} fill="none" strokeLinecap="round" />
        {/* zari border glint */}
        <path d={`M 530 980 C 520 1060 ${500 + 20 * Math.sin(t * 1.3)} 1140 ${510 + 24 * Math.sin(t * 1.1)} 1220`} stroke="#d9a94a" strokeWidth={3} fill="none" opacity={0.5 * fl} transform="translate(10 0)" />
      </g>
      <rect y={1480} width={1080} height={440} fill="#0a0604" />
    </g>
  );
};

// ---------- the room: Maa's charpai (rajai up to the head), Nani's cot, wall clock ----------
export const S11RoomScene: React.FC<{
  t: number;
  lamp?: number;
  focus?: number; // 0 wide -> 1 close on Maa's charpai
  handOut?: number; // a long grey hand slides out of the rajai to the floor (nobody notices)
  rise?: number; // JS3 prep: the rajai slowly lifts
  up?: number; // JS3: sits bolt upright, too tall, head bends to us
  naniUp?: number; // Nani sits up on her cot, plain
  clockRun?: boolean;
}> = ({ t, lamp = 0.55, focus = 0, handOut = 0, rise = 0, up = 0, naniUp = 0, clockRun = true }) => {
  const fl = lamp * (0.85 + 0.15 * nz('s11r', t * 5));
  const breath = rise > 0.01 || up > 0.01 ? 0 : Math.sin(t * 1.7);
  const pend = clockRun ? Math.sin(t * Math.PI) * 14 : 0;
  const z = 1 + 0.75 * c01(focus);
  const H = lerp(0, 380, c01(rise)) + lerp(0, 380, c01(up));
  const tilt = 72 * c01((up - 0.35) / 0.65);
  return (
    <g>
      <defs>
        <radialGradient id="s11r-l" cx={560} cy={1640} r={1150} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={S11_AMBER} stopOpacity={0.45 * fl} />
          <stop offset="100%" stopColor="#050304" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="#0d0907" />
      <g transform={`translate(430 1180) scale(${z}) translate(-430 -1180)`}>
        <rect x={-400} y={-400} width={1880} height={2720} fill="url(#s11r-l)" />
        {/* back wall details: shelf, clock, the tied window up right */}
        <rect x={-400} y={1250} width={1880} height={1400} fill="#0a0605" />
        <g transform="translate(200 560)">
          <rect x={-60} y={-90} width={120} height={260} rx={12} fill="#1e140c" stroke="#3a2818" strokeWidth={4} />
          <circle cx={0} cy={-25} r={46} fill="#cfc2a8" opacity={0.45 * Math.max(0.4, fl)} />
          <line x1={0} y1={-25} x2={0} y2={-58} stroke="#120c08" strokeWidth={4} />
          <line x1={0} y1={-25} x2={22} y2={-12} stroke="#120c08" strokeWidth={3} />
          <g transform={`rotate(${pend} 0 40)`}>
            <line x1={0} y1={40} x2={0} y2={130} stroke="#8a6a3a" strokeWidth={3} />
            <circle cx={0} cy={134} r={14} fill="#a8823f" />
          </g>
        </g>
        <g transform="translate(820 600)">
          <rect x={-110} y={-150} width={220} height={300} fill="#0b0705" stroke="#2e1d11" strokeWidth={6} />
          <rect x={-3} y={-140} width={6} height={280} fill="#0d1726" />
          <circle cx={0} cy={0} r={14} fill="#6a2e40" />
          <path d="M -6 10 q -10 50 -4 90" stroke="#7d3a4e" strokeWidth={10} fill="none" />
        </g>
        {/* Nani's cot (right, nearer) */}
        <g transform="translate(900 1420)">
          <rect x={-260} y={-40} width={520} height={80} rx={10} fill="#1a110a" stroke="#2c1d11" strokeWidth={5} />
          {naniUp < 0.5 ? (
            <path d="M -230 -30 C -200 -90 120 -100 220 -60 C 240 -40 230 -20 220 -20 Z" fill="#3a2b22" stroke={S11_AMBER} strokeOpacity={0.3 * fl} strokeWidth={3} />
          ) : null}
          {naniUp > 0.01 && (
            <g opacity={c01(naniUp * 1.5)} transform={`translate(-60 ${lerp(-10, -40, naniUp)})`}>
              {/* Nani sitting up: white sari, half lit, rubbing her eyes (plain, human) */}
              <path d="M -120 20 C -130 -120 -90 -230 -30 -260 C -40 -330 0 -380 40 -380 C 84 -380 110 -330 96 -270 C 150 -230 170 -110 160 20 Z" fill="#cfc6b6" opacity={0.85} />
              <path d="M -120 20 C -130 -120 -90 -230 -30 -260 C -40 -330 0 -380 40 -380 C 84 -380 110 -330 96 -270 C 150 -230 170 -110 160 20 Z" fill="#000" opacity={0.45} />
              <path d="M -30 -260 C -40 -330 0 -380 40 -380 C 60 -380 70 -372 76 -362 C 30 -350 0 -300 -6 -240 Z" fill={S11_AMBER} opacity={0.25 * fl} />
              <ellipse cx={34} cy={-318} rx={34} ry={44} fill="#6e4a32" />
              <ellipse cx={34} cy={-318} rx={34} ry={44} fill="#000" opacity={0.35} />
              <path d="M 70 -230 C 90 -280 60 -310 40 -320" stroke="#6e4a32" strokeWidth={22} strokeLinecap="round" fill="none" />
            </g>
          )}
        </g>
        {/* Maa's charpai */}
        <g transform="translate(430 1180)">
          <rect x={-300} y={40} width={600} height={70} rx={10} fill="#1d130b" stroke="#33220f" strokeWidth={6} />
          {Array.from({ length: 16 }).map((_, i) => <line key={i} x1={-290 + i * 38} y1={44} x2={-276 + i * 38} y2={106} stroke="#2e2013" strokeWidth={3} />)}
          <rect x={-292} y={110} width={20} height={120} fill="#160e08" />
          <rect x={272} y={110} width={20} height={120} fill="#160e08" />
          {/* pillow */}
          <ellipse cx={-230} cy={30} rx={70} ry={30} fill="#5d5448" />
          {/* the rajai body. Breathes. Then lifts. */}
          <g transform={`translate(0 50) scale(1 ${1 + 0.03 * breath}) translate(0 -50)`}>
            {H < 1 ? (
              <path d="M -280 50 C -270 -30 -190 -60 -120 -50 C -40 -90 120 -80 200 -40 C 260 -10 290 20 290 50 Z" fill="#4d2a2f" stroke={S11_AMBER} strokeOpacity={0.35 * fl} strokeWidth={3} />
            ) : (
              <g>
                {/* the sitting shape under the rajai: far too tall, the head end bending toward us */}
                <path d={`M -280 50 C -270 ${-40 - H * 0.2} -230 ${-60 - H * 0.8} -170 ${-70 - H} L 40 ${-70 - H} C 120 ${-60 - H * 0.6} 250 -20 290 50 Z`} fill="#4d2a2f" stroke={S11_AMBER} strokeOpacity={0.35 * fl} strokeWidth={3} />
                <g transform={`translate(-60 ${-70 - H}) rotate(${tilt}) scale(${1 + 0.5 * c01(up)})`}>
                  <path d="M -110 0 C -120 -90 -60 -170 0 -170 C 60 -170 120 -90 110 0 Z" fill="#4d2a2f" stroke={S11_AMBER} strokeOpacity={0.4 * fl} strokeWidth={3} />
                  {/* Maa's dupatta over the head, and a black hollow where a face should be */}
                  <path d="M -112 -10 C -116 -100 -60 -176 0 -176 C 50 -176 96 -130 110 -70" stroke="#7d3a4e" strokeWidth={16} fill="none" />
                  <ellipse cx={8} cy={-62} rx={46} ry={58} fill="#020101" opacity={c01(up * 1.4)} />
                </g>
                {/* grey fingers gripping the rajai edge */}
                <g opacity={c01(up * 1.6)}>
                  {[0, 1, 2, 3].map((i) => (
                    <path key={i} d={`M ${30 + i * 24} ${-40 - H * 0.55} q 8 40 -6 ${90 + i * 6}`} stroke="#8a8680" strokeWidth={13} strokeLinecap="round" fill="none" />
                  ))}
                  {[0, 1, 2, 3].map((i) => (
                    <path key={i} d={`M ${24 + i * 24} ${50 - H * 0.55 + i * 6} l -4 22`} stroke="#c9b77a" strokeWidth={8} strokeLinecap="round" />
                  ))}
                </g>
              </g>
            )}
          </g>
          {/* the grey hand that slid out of the rajai and down to the floor */}
          {handOut > 0.01 && (
            <g transform={`translate(160 ${lerp(-10, 150, c01(handOut))})`}>
              <path d="M -30 -110 C -26 -60 -20 -20 -10 0 L 30 0 C 34 -40 30 -80 24 -110 Z" fill="#46433f" />
              {[0, 1, 2, 3].map((i) => (
                <g key={i}>
                  <path d={`M ${-12 + i * 12} 0 l ${3 - i} ${60 + i * 5} l ${-6 + i * 2} ${70 + i * 7}`} stroke="#4f4b46" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  <circle cx={-12 + i * 12 + 3 - i} cy={60 + i * 5} r={7} fill="#57534d" />
                  <path d={`M ${-16 + i * 15} ${128 + i * 12} l -2 18`} stroke="#9c8d5c" strokeWidth={6} strokeLinecap="round" />
                </g>
              ))}
            </g>
          )}
        </g>
        <Lantern x={560} y={1600} s={0.8} t={t} id="s11rl" lit={fl} />
      </g>
      <rect y={1660} width={1080} height={260} fill="#040302" opacity={0.85} />
    </g>
  );
};

export const S11EndBg: React.FC<{ t: number }> = ({ t }) => (
  <g opacity={0.4}>
    <S11DoorScene t={t} lit={0.35} />
  </g>
);
