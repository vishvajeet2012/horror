// Story 5 (उतारा) Part 2 "फेरे" shots. Each returns SVG for a 1080x1920 frame; t = seconds.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { FONT } from './fonts';
import { AMBER, Ankit, Doll, ease, FogBank, Ghoonghat, Guddi, Hand, Lantern, MehndiHand, Peepal, RED, SINDOOR, Utaara } from './ut';
import { Fields, NightSky, Zoom } from './ut-p1';

// ---------- Hook ----------

// Asleep on his feet: walking down the field path toward the camera, eyes shut, head lolling, the red
// chunri on his wrist pulled taut ahead of him into the dark, toward the far-off peepal.
export const SleepWalk: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const bob = Math.abs(Math.sin(t * 3.2)) * 10;
  return (
    <g>
      <NightSky t={t} id="sw" moon={[860, 300]} />
      <Peepal x={300} y={905} s={0.3} t={t} id="swp" light={0.05} />
      <Fields t={t} hz={900} id="sw" light={0.08} />
      <FogBank t={t} y={940} id="swf" opacity={0.65} spread={130} />
      <g transform={`translate(540 1100) scale(${1 + ease(p) * 0.12}) translate(-540 -1100) translate(0 ${bob})`}>
        <path d={`M 860 1500 C 760 1300 520 1100 330 900`} stroke={RED} strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.9} />
        <Ankit cx={560} cy={1070} s={1.1} t={t} id="swa" pal="phone" eyes="closed" tilt={10 + Math.sin(t * 1.6) * 4} />
        <rect x={186} y={1774} width={748} height={160} fill="#1e1018" />
        <Hand x={880} y={1620} rot={-30} s={0.95} skin="#6a5a5a" line="#1b1410" sleeve="#1e1018" spread={0.9} curl={0.2} />
        <rect x={830} y={1500} width={90} height={70} rx={16} fill={RED} transform="rotate(-30 875 1535)" />
      </g>
    </g>
  );
};

// ---------- Morning ----------

// The haldi: Guddi on a low stool in the courtyard, turmeric on her face, women's hands reaching in
// with more; marigold strings, sunlight. Ankit pale at the edge of it.
export const HaldiDay: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g transform={`translate(540 960) scale(${1 + ease(p) * 0.08}) translate(-540 -960)`}>
    <rect width={1080} height={1920} fill="#e9cf9a" />
    <rect x={0} y={0} width={1080} height={300} fill="#a8c2d8" />
    <rect x={0} y={300} width={1080} height={40} fill="#b8864a" />
    {[0, 1, 2].map((i) => <path key={i} d={`M -40 ${360 + i * 16} Q 540 ${560 + i * 16} 1120 ${360 + i * 16}`} stroke={i % 2 ? '#f29a1a' : '#f2c21a'} strokeWidth={22} fill="none" strokeDasharray="4 18" strokeLinecap="round" />)}
    <rect x={0} y={1500} width={1080} height={420} fill="#c9a874" />
    <Guddi cx={600} cy={900} s={1.1} t={t} id="hdg" haldi={1} cloth="#e8a22a" dupatta="#f2c21a" smile={0.8} look={-0.3} />
    {[[300, 1220, 40], [910, 1180, -40]].map(([x, y, r], i) => (
      <g key={i}>
        <Hand x={x} y={y} rot={r} s={0.9} skin="#b98463" sleeve={i ? '#2a6a4a' : '#8a2a5a'} spread={0.7} curl={0.4} />
        <circle cx={x + (i ? -50 : 50)} cy={y - 150} r={26} fill="#f2c21a" opacity={0.9} />
      </g>
    ))}
    <Ankit cx={150} cy={1500} s={0.85} t={t} id="hda" pal="warm" eyes="wide" look={0.6} shadow={0.15} />
    <rect width={1080} height={1920} fill="#fff6dc" opacity={0.08} />
  </g>
);

// His charpai in the dim morning room: his hand lifts the pillow — and the doll is lying under it.
export const PillowDoll: React.FC<{ t: number; lift: number; p: number }> = ({ t, lift, p }) => {
  const l = ease(lift);
  return (
    <Zoom z={1 + ease(p) * 0.25} cx={560} cy={1150}>
      <rect width={1080} height={1920} fill="#2a2420" />
      <path d="M 760 0 L 1080 0 L 1080 900 L 400 1920 L 120 1920 Z" fill="#fff2d0" opacity={0.08} />
      <rect x={80} y={700} width={920} height={1100} rx={20} fill="#6a4a2e" />
      <rect x={120} y={740} width={840} height={1020} fill="#3a2a1c" />
      {Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M ${120 + i * 40} 740 L ${120 + i * 40 + 80} 1760`} stroke="#5a4430" strokeWidth={4} opacity={0.6} />)}
      <rect x={160} y={1150} width={760} height={600} rx={20} fill="#c9c2b4" />
      <Doll x={560} y={1060} s={1.6} rot={-80} t={t} id="pdd" light={0.75} glint={l > 0.8 ? 1 : 0} />
      <g transform={`translate(560 ${1000 - l * 260}) rotate(${-l * 14})`}>
        <rect x={-300} y={-130} width={600} height={260} rx={70} fill="#e8e2d4" />
        <path d="M -280 -60 Q 0 -120 280 -60" stroke="#c9c2b4" strokeWidth={8} fill="none" />
      </g>
      <Hand x={820 - l * 40} y={1280 - l * 260} rot={-60} s={1.1} skin="#b98463" sleeve="#6a2a30" spread={0.6} curl={0.7} />
    </Zoom>
  );
};

// His wrist in daylight: a red bruise where the chunri was, its gold-dot pattern pressed into the skin.
export const WristMark: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <Zoom z={1 + ease(p) * 0.2} cx={540} cy={1000}>
    <rect width={1080} height={1920} fill="#d9cdb4" />
    <path d="M -100 1300 C 200 1180 500 1080 1180 900 L 1180 1200 C 600 1320 260 1420 -100 1560 Z" fill="#b98463" />
    <path d="M -100 1300 C 200 1180 500 1080 1180 900" stroke="#8a5a40" strokeWidth={6} fill="none" opacity={0.5} />
    <path d="M 420 1150 C 440 1240 450 1330 450 1380 L 560 1350 C 556 1290 546 1200 530 1120 Z" fill="#a8182a" opacity={0.75} />
    {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={440 + (i % 2) * 50} cy={1160 + Math.floor(i / 2) * 50} r={6} fill="#6a0a14" opacity={0.7} />)}
    <Hand x={170} y={1420} rot={-100} s={1.3} skin="#b98463" sleeve="#6a2a30" spread={0.8} curl={0.4} />
  </Zoom>
);

// ---------- The crossroads by day ----------

export const CrossDay: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill="#c9d4dc" />
    <rect x={0} y={1200} width={1080} height={720} fill="#a8916a" />
    <Peepal x={540} y={1240} s={0.9} t={t} id="cdp" light={0.85} />
    <Utaara x={540} y={1460} s={0.95} t={t} id="cdu" light={1} lit={0} broken={1} />
    <FogBank t={t} y={1250} id="cdf" opacity={0.25} spread={90} color="#e8eef2" />
  </g>
);

// A shard of the pot in his palm: inside it, in sindoor, "गुड्डी". Beside it the black thread with a
// tiny silver ghungroo. zoom 0..1 moves onto the ghungroo.
export const ShardName: React.FC<{ t: number; zoom: number }> = ({ t, zoom }) => {
  const z = ease(zoom);
  return (
    <Zoom z={1 + z * 0.9} cx={540 + z * 260} cy={1000 + z * 300}>
      <rect width={1080} height={1920} fill="#a8916a" />
      {Array.from({ length: 40 }).map((_, i) => <circle key={i} cx={(i * 197) % 1080} cy={(i * 331) % 1920} r={6 + (i % 4) * 4} fill="#8a7454" />)}
      <path d="M -100 1500 C 200 1400 400 1380 700 1460 L 1180 1700 L 1180 1920 L -100 1920 Z" fill="#b98463" />
      <g transform="translate(520 1020) rotate(-8)">
        <path d="M -330 -160 C -120 -260 160 -260 360 -150 L 300 220 C 120 150 -120 150 -280 230 Z" fill="#9a5430" />
        <path d="M -300 -120 C -110 -210 140 -210 330 -110 L 280 180 C 110 120 -110 120 -260 190 Z" fill="#7a3a1e" />
        <text x={0} y={60} textAnchor="middle" fontFamily={FONT.pen} fontWeight={700} fontSize={190} fill={SINDOOR} transform="rotate(-4)">गुड्डी</text>
        <path d="M -200 120 q 40 -20 80 6" stroke={SINDOOR} strokeWidth={10} fill="none" opacity={0.6} />
      </g>
      <path d="M 120 1380 C 300 1300 500 1360 700 1300 C 820 1270 900 1320 980 1300" stroke="#050505" strokeWidth={6} fill="none" />
      <g transform="translate(800 1300)">
        <circle cx={0} cy={0} r={34} fill="#c9ccd2" />
        <circle cx={-10} cy={-12} r={10} fill="#ffffff" opacity={0.8} />
        <path d="M -30 8 L 30 8" stroke="#6a6e76" strokeWidth={6} />
        <circle cx={0} cy={14} r={6} fill="#2a2e36" />
      </g>
    </Zoom>
  );
};

// ---------- Night: tied down ----------

// From above: Ankit on the charpai, rope looped round both wrists and the frame, a lantern on the floor.
export const RopeCharpai: React.FC<{ t: number; lit: number; p: number }> = ({ t, lit, p }) => (
  <Zoom z={1 + ease(p) * 0.12} cx={540} cy={1000}>
    <rect width={1080} height={1920} fill="#07060a" />
    <rect x={120} y={360} width={840} height={1400} rx={20} fill="#3a2a1c" />
    <rect x={160} y={400} width={760} height={1320} fill="#1e160f" />
    {Array.from({ length: 20 }).map((_, i) => <path key={i} d={`M ${160 + i * 40} 400 L ${160 + i * 40 + 120} 1720`} stroke="#4a3a28" strokeWidth={4} opacity={0.6} />)}
    <ellipse cx={540} cy={560} rx={240} ry={110} fill="#5a5a66" />
    <Ankit cx={540} cy={600} s={0.75} t={t} id="rca" pal="phone" eyes="wide" look={Math.sin(t * 1.3) * 0.6} shadow={0.35 - lit * 0.25} />
    <path d="M 220 820 C 380 760 700 760 860 820 L 880 1700 L 200 1700 Z" fill="#2a2f40" />
    {[-1, 1].map((sd) => (
      <g key={sd}>
        <Hand x={540 + sd * 300} y={1180} rot={sd * 160} s={0.8} skin="#7a6a6a" line="#1b1410" sleeve="#1e1018" spread={0.8} curl={0.5} />
        {[0, 1, 2].map((k) => <ellipse key={k} cx={540 + sd * 300} cy={1180 + k * 18} rx={60} ry={14} fill="none" stroke="#c9b48a" strokeWidth={8} />)}
        <path d={`M ${540 + sd * 340} 1190 L ${540 + sd * 400} 1230`} stroke="#c9b48a" strokeWidth={8} />
      </g>
    ))}
    <Lantern x={1000} y={1500} s={0.8} t={t} id="rcl" lit={lit} glow={1} />
    <rect width={1080} height={1920} fill="#000" opacity={0.4 * (1 - lit)} />
  </Zoom>
);

// The courtyard at night from his doorway: moonlight, marigold strings gone dark, a dari with the
// dholak on it. shake 0..1 = the dholak jolted by an unseen thaap.
export const NightAangan: React.FC<{ t: number; shake: number }> = ({ t, shake }) => {
  const j = shake * noise2D('naj', t * 40, 0) * 8;
  return (
    <g>
      <rect width={1080} height={1920} fill="#0a0e18" />
      <rect x={0} y={0} width={1080} height={700} fill="#121a2a" />
      <rect x={60} y={380} width={300} height={560} fill="#06080e" />
      <rect x={720} y={380} width={300} height={560} fill="#06080e" />
      <rect x={0} y={940} width={1080} height={980} fill="#1a2234" />
      <ellipse cx={540} cy={1300} rx={520} ry={260} fill="#9fb4d6" opacity={0.08} />
      {[0, 1].map((i) => <path key={i} d={`M -40 ${300 + i * 18} Q 540 ${480 + i * 18} 1120 ${300 + i * 18}`} stroke={i ? '#4a3a1a' : '#5a4a1e'} strokeWidth={18} fill="none" strokeDasharray="4 16" strokeLinecap="round" />)}
      <path d="M 260 1300 L 820 1300 L 900 1520 L 180 1520 Z" fill="#3a1e2a" />
      <path d="M 260 1300 L 820 1300 L 900 1520 L 180 1520 Z" fill="none" stroke="#5a3a1a" strokeWidth={8} strokeDasharray="20 12" />
      <g transform={`translate(${540 + j} 1380) rotate(${-8 + j * 0.6})`}>
        <rect x={-160} y={-70} width={320} height={140} rx={68} fill="#4a2a18" />
        {[-110, -55, 0, 55, 110].map((x) => <path key={x} d={`M ${x} -68 L ${x + 24} 68`} stroke="#8a7a5a" strokeWidth={5} />)}
        <ellipse cx={-160} cy={0} rx={22} ry={70} fill="#8a7a5a" />
        <ellipse cx={160} cy={0} rx={22} ry={70} fill="#8a7a5a" />
      </g>
      {[[300, 1600], [780, 1640]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={90} ry={26} fill="#3a3a44" />)}
      <path d="M 0 0 H 100 V 1920 H 0 Z M 980 0 H 1080 V 1920 H 980 Z" fill="#05060a" />
      <rect x={0} y={0} width={1080} height={90} fill="#05060a" />
      <FogBank t={t} y={1200} id="naf" opacity={0.25} spread={140} />
    </g>
  );
};

// His face close, tied down, lantern light from below; lit 0..1 dies with the lantern.
export const RopeFace: React.FC<{ t: number; lit: number; look: number; lift?: number }> = ({ t, lit, look, lift = 0 }) => {
  const fl = lit * (0.85 + 0.15 * noise2D('rfl', t * 9, 0));
  return (
    <g>
      <rect width={1080} height={1920} fill="#05060a" />
      <ellipse cx={540} cy={1100} rx={460} ry={220} fill="#3a3a44" opacity={0.6} />
      <g transform={`translate(0 ${-ease(lift) * 80})`}>
        <Ankit cx={540} cy={960} s={1.35} t={t} id="rfa" pal="warm" eyes="wide" look={look} shadow={Math.max(0, 0.75 - fl * 0.65)} />
      </g>
      <ellipse cx={540} cy={1700} rx={700} ry={500} fill={AMBER} opacity={0.14 * fl} />
      <rect width={1080} height={1920} fill="#000" opacity={0.55 * (1 - lit)} />
    </g>
  );
};

// ⚡ In the dark, right over him: her face under the ghoonghat, looking down at him.
export const GhoonghatOver: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g>
    <rect width={1080} height={1920} fill="#020203" />
    <Ghoonghat cx={540 + noise2D('gox', t * 22, 0) * 12} cy={900} s={2.4 + ease(p) * 0.4} t={t} id="go" light={0.7} tilt={-22} />
  </g>
);

// ---------- Dawn ----------

// Dawn at the crossroads: grey-pink sky, fog, the peepal, and him standing at its foot.
export const DawnPeepal: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g>
    <defs>
      <linearGradient id="dawnSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#2a3448" />
        <stop offset="70%" stopColor="#8a7a8a" />
        <stop offset="100%" stopColor="#c8a08a" />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#dawnSky)" />
    <rect x={0} y={1300} width={1080} height={620} fill="#2a2620" />
    <g transform={`translate(540 1320) scale(${1 + ease(p) * 0.15}) translate(-540 -1320)`}>
      <Peepal x={540} y={1330} s={0.8} t={t} id="dpp" light={0.35} />
      <g transform="translate(620 1330)">
        <ellipse cx={0} cy={-300} rx={36} ry={42} fill="#0e0c10" />
        <path d="M -55 -255 L 55 -255 L 46 -60 L -46 -60 Z" fill="#1e1018" />
        <path d="M -30 -60 L -36 0 M 30 -60 L 36 0" stroke="#0e0c10" strokeWidth={24} />
        <path d="M 52 -200 C 90 -160 120 -120 150 -110" stroke="#c9b48a" strokeWidth={6} fill="none" />
      </g>
    </g>
    <FogBank t={t} y={1300} id="dpf" opacity={0.6} spread={140} color="#c8c0c8" />
  </g>
);

// His wrist at dawn: the rope round it snapped and frayed, the red chunri still knotted on.
export const BrokenRope: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill="#3a3440" />
    <ellipse cx={540} cy={1100} rx={700} ry={500} fill="#c8a08a" opacity={0.15} />
    <Hand x={540} y={1300} rot={-10} s={1.6} skin="#8a7a7a" line="#1b1410" sleeve="#1e1018" spread={0.7} curl={0.6} />
    {[0, 1, 2].map((k) => <ellipse key={k} cx={540} cy={1290 + k * 26} rx={130} ry={24} fill="none" stroke="#c9b48a" strokeWidth={12} />)}
    <path d="M 650 1320 C 760 1380 820 1480 860 1600" stroke="#c9b48a" strokeWidth={12} fill="none" />
    {[-20, -6, 8, 22].map((d, i) => <path key={i} d={`M 860 1600 l ${d} ${30 + (i % 2) * 14}`} stroke="#c9b48a" strokeWidth={4} />)}
    <rect x={470} y={1340} width={140} height={60} rx={16} fill={RED} />
    <path d="M 600 1370 C 700 1420 760 1500 800 1700" stroke={RED} strokeWidth={30} fill="none" strokeLinecap="round" />
    <FogBank t={t} y={1600} id="brf" opacity={0.4} spread={140} color="#c8c0c8" />
  </g>
);

// ---------- Back in the village ----------

// The house from below in the morning: the upper window, Guddi standing in it.
export const HouseWindow: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g transform={`translate(540 700) scale(${1 + ease(p) * 0.2}) translate(-540 -700)`}>
    <rect width={1080} height={1920} fill="#b8c8d8" />
    <rect x={120} y={260} width={840} height={1660} fill="#d9b27a" />
    <rect x={120} y={1000} width={840} height={30} fill="#b8864a" />
    {[0, 1, 2].map((i) => <path key={i} d={`M 120 ${1050 + i * 16} Q 540 ${1200 + i * 16} 960 ${1050 + i * 16}`} stroke={i % 2 ? '#f29a1a' : '#f2c21a'} strokeWidth={20} fill="none" strokeDasharray="4 16" strokeLinecap="round" />)}
    <rect x={400} y={460} width={280} height={360} fill="#140e0c" />
    <g clipPath="url(#hwWin)">
      <Guddi cx={540} cy={640} s={0.5} t={t} id="hwg" smile={0.5} cloth="#c8452a" dupatta="#e0602a" look={0.3} lookY={0.6} />
    </g>
    <defs><clipPath id="hwWin"><rect x={400} y={460} width={280} height={360} /></clipPath></defs>
    <rect x={400} y={460} width={280} height={360} fill="none" stroke="#6a3a1e" strokeWidth={20} />
    <rect x={380} y={810} width={320} height={26} fill="#6a3a1e" />
    <rect x={360} y={1400} width={360} height={520} rx={10} fill="#6a3a1e" />
  </g>
);

// Guddi at the window, close: henna on her hands on the sill, a calm, still smile. back 0..1 = she
// steps back into the dark room; show = her ghoonghat in the dark behind where Guddi stood.
export const GuddiWindow: React.FC<{ t: number; talk: number; back: number; show: number }> = ({ t, talk, back, show }) => {
  const b = ease(back);
  return (
    <g>
      <rect width={1080} height={1920} fill="#d9b27a" />
      <rect x={90} y={240} width={900} height={1260} fill="#0e0a09" />
      <g clipPath="url(#gwWin)">
        {show > 0 && <g opacity={show}><Ghoonghat cx={560} cy={760} s={1.1} t={t} id="gwgh" light={0.55} tilt={-18} /></g>}
        <g opacity={1 - b} transform={`translate(540 900) scale(${1 - b * 0.25}) translate(-540 -900)`}>
          <Guddi cx={540} cy={840} s={1.25} t={t} id="gwg" talk={talk} smile={0.85} cloth="#c8452a" dupatta="#e0602a" look={0} lookY={0.7} blinkSeed={9} />
        </g>
      </g>
      <defs><clipPath id="gwWin"><rect x={90} y={240} width={900} height={1260} /></clipPath></defs>
      <rect x={90} y={240} width={900} height={1260} fill="none" stroke="#6a3a1e" strokeWidth={36} />
      <rect x={50} y={1480} width={980} height={60} fill="#6a3a1e" />
      {b < 0.5 && (
        <g opacity={1 - b * 2}>
          <MehndiHand x={360} y={1660} rot={20} s={0.9} sleeve="#c8452a" spread={0.8} curl={0.3} />
          <MehndiHand x={720} y={1660} rot={-20} s={0.9} sleeve="#c8452a" spread={0.8} curl={0.3} />
        </g>
      )}
      <rect x={0} y={1540} width={1080} height={380} fill="#c9a874" />
    </g>
  );
};
