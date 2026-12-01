// Story 6 (चौथा कंधा) Part 5 "चौथा कंधा" (FINALE) shots. The truth in the lamplit room (Papa on the cot edge, Maa in
// the doorway with the kalash; her pallu slips: the parting bare; Manu's cap comes off: a shaved head), the याद
// flashback (Lucknow morning, the white van as he told it… and as it was: a body on ice in the back; the kafan
// shop, the mundan, the four shoulders, the bend), the payoff frames (the empty place by the window, the lit
// footage, the register with its burnt header gone), the fifth night (the bier in the room, the face under the
// shroud, burnt faces of the forefathers, Papa reaching for Chutki, Manu between them, Papa's hand on Maa's head,
// the feet left toward the door), dawn (four shoulders, Amma's shutters, the Ganga, Papa turning back once) and the
// reversed rule in a stranger's room. Each returns SVG for a 1080x1920 frame; t = seconds.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { ManFace } from './kp-people';
import { Hand } from './sr';
import { FogBank, Lantern } from './ut';
import { Zoom } from './ut-p1';
import { Glow } from './ut-p4';
import { AmmaWindow, Ash, Bearer, GROUND, Lane, type LanePal, scaleAt } from './ck-t';
import { Breath } from './ck-p1';
import { Kid } from './ck-p2';
import { FootageUI } from './footage';
import { FONT } from './fonts';

const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (p: number) => { const q = clamp01(p); return q * q * (3 - 2 * q); };

const CAP = '#2a2f3a', CAP2 = '#3a404d';
const SAREE = '#4a3034', SAREE_EDGE = '#7a6034';
const PAPA_HAIR = '#4a4640';

// ---------- Small things ----------

// Manu's woollen cap, centred on a ManFace head at scale 1 (as ck-p3).
const Cap: React.FC = () => (
  <g>
    <path d="M -152 -46 C -160 -236 160 -236 152 -46 Q 0 -86 -152 -46 Z" fill={CAP} />
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${-120 + i * 30} -200 L ${-128 + i * 32} -60`} stroke="#1c2029" strokeWidth={5} opacity={0.55} />)}
    <path d="M -156 -60 Q 0 -100 156 -60 L 158 -18 Q 0 -60 -158 -18 Z" fill={CAP2} />
  </g>
);

// A rope cot (khaat) in side view; origin = middle of the frame top.
const Khaat: React.FC<{ w?: number }> = ({ w = 700 }) => (
  <g>
    {[-1, 1].map((sd) => <rect key={sd} x={sd * (w / 2 - 20) - 14} y={-6} width={28} height={150} fill="#3a2614" />)}
    <rect x={-w / 2} y={-14} width={w} height={34} rx={6} fill="#4a321c" />
    <g stroke="#7a6040" strokeWidth={3} opacity={0.7}>
      {Array.from({ length: Math.round(w / 34) }).map((_, i) => <path key={i} d={`M ${-w / 2 + 10 + i * 34} -10 l 18 26`} />)}
    </g>
  </g>
);

// The lamplit room at evening/night: back wall, the jaali window (left), the blue door's edge (right) with light
// under it, a lantern on the floor. dusk: the window still a little blue. Drawn full frame.
const RoomBg: React.FC<{ t: number; id: string; dusk?: number; lamp?: number }> = ({ t, id, dusk = 0.3, lamp = 0.8 }) => (
  <g>
    <rect width={1080} height={1920} fill="#0e0f13" />
    <rect y={1380} width={1080} height={540} fill="#0a0907" />
    <rect x={60} y={560} width={260} height={360} fill={`rgb(${Math.round(16 + 30 * dusk)},${Math.round(22 + 40 * dusk)},${Math.round(36 + 60 * dusk)})`} />
    <g stroke="#05060a" strokeWidth={10}>{[0, 1, 2, 3].map((k) => <path key={k} d={`M ${100 + k * 60} 560 V 920`} />)}<path d="M 60 680 H 320 M 60 800 H 320" /></g>
    <rect x={60} y={560} width={260} height={360} fill="none" stroke="#2a1c10" strokeWidth={22} />
    <rect x={930} y={520} width={150} height={860} fill="#2f4a5a" />
    {Array.from({ length: 8 }).map((_, r) => <circle key={r} cx={990} cy={580 + r * 96} r={8} fill="#9c7a2e" />)}
    <rect x={918} y={500} width={24} height={880} fill="#2a1c10" />
    <rect x={942} y={1372} width={140} height={8} fill="#ffd58a" opacity={0.55 * (0.85 + 0.15 * noise2D(`${id}u`, t * 4, 0))} />
    <path d="M 560 520 h 120 v 120 h -120 Z M 560 520 q 60 -60 120 0" fill="#07080b" />
    <Lantern x={150} y={1290} s={0.6} t={t} id={`${id}l`} lit={lamp} glow={lamp} />
  </g>
);

// Papa sitting on the edge of his cot in profile (facing left, toward the window). bow 0..1: head down.
// lift 0..1 raises it again. No breath, ever.
const PapaSitting: React.FC<{ x: number; y: number; s?: number; bow?: number }> = ({ x, y, s = 1, bow = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -80 0 Q -100 -160 -60 -300 Q 0 -340 70 -300 Q 100 -160 80 0 Z" fill="#3a4250" />
    <path d="M -70 -10 L -150 -10 Q -170 60 -150 200 L -110 200 L -110 40 L -60 40 Z" fill="#2a2e36" />
    <path d="M -50 -280 Q -110 -230 -110 -120" stroke="#3a4250" strokeWidth={34} strokeLinecap="round" fill="none" />
    <g transform={`rotate(${-bow * 28} 0 -320)`}>
      <ellipse cx={0} cy={-380} rx={70} ry={84} fill="#8a6450" />
      <path d="M -66 -390 Q -86 -380 -84 -360 Q -76 -350 -66 -352" fill="#8a6450" />
      <path d="M -40 -440 Q 0 -472 60 -440 Q 78 -400 66 -350 Q 40 -420 -30 -430 Z" fill={PAPA_HAIR} />
      <path d="M -50 -398 l 16 2" stroke="#1a0e08" strokeWidth={5} />
      <path d="M -54 -330 q 10 4 20 0" stroke="#3a1a14" strokeWidth={4} fill="none" />
      <path d="M -10 -312 Q 30 -300 50 -320" stroke="#4a4642" strokeWidth={10} fill="none" opacity={0.6} />
    </g>
  </g>
);

// Maa standing, holding the kalash in front of her (front view), pallu over her head. Feet at the origin, ~760 tall.
const MaaStanding: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <path d="M -150 0 Q -170 -360 -110 -560 Q -40 -640 40 -640 Q 120 -600 150 -480 Q 180 -260 160 0 Z" fill={SAREE} />
    <path d="M -110 -560 Q -40 -640 40 -640 Q 120 -600 150 -480" stroke={SAREE_EDGE} strokeWidth={10} fill="none" opacity={0.5} />
    <ellipse cx={0} cy={-680} rx={72} ry={86} fill="#8a6a56" />
    <path d="M -90 -640 Q -100 -780 0 -790 Q 100 -780 92 -640 Q 60 -720 0 -724 Q -60 -720 -90 -640 Z" fill={SAREE} />
    <path d="M -90 -640 Q -60 -720 0 -724 Q 60 -720 92 -640" stroke={SAREE_EDGE} strokeWidth={6} fill="none" opacity={0.5} />
    {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 26} cy={-690} rx={10} ry={6} fill="#1a0e08" />)}
    <g transform="translate(0 -440)">
      <ellipse cx={0} cy={0} rx={86} ry={76} fill="#6a3a1e" />
      <path d="M -86 -6 Q -76 -76 0 -80 Q 76 -76 86 -6 Q 60 30 0 34 Q -60 30 -86 -6 Z" fill="#8a1218" />
      <rect x={-30} y={-108} width={60} height={30} rx={6} fill="#5a3218" />
    </g>
    <Breath t={t} x={10} y={-640} s={0.6} every={3.4} seed={0.7} />
  </g>
);

// Manu from behind (woollen cap), shoulders up, ~ at scale 1 the head is ~150 wide. bare: the cap is off,
// a freshly shaved head instead.
const ManuBack: React.FC<{ x: number; y: number; s?: number; bare?: boolean; t: number; breath?: boolean }> = ({ x, y, s = 1, bare = false, t, breath = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -220 260 Q -210 40 -60 0 Q 0 -10 60 0 Q 210 40 220 260 Z" fill="#141820" />
    <ellipse cx={0} cy={-80} rx={112} ry={126} fill="#0f1218" />
    {bare
      ? (
        <g>
          <ellipse cx={0} cy={-90} rx={112} ry={126} fill="#6a4a38" />
          <ellipse cx={-20} cy={-130} rx={70} ry={54} fill="#8a6a54" opacity={0.45} />
          <ellipse cx={0} cy={-90} rx={112} ry={126} fill="#3a2c24" opacity={0.35} />
          {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 110} cy={-70} rx={18} ry={30} fill="#6a4a38" />)}
        </g>
      )
      : (
        <g>
          <path d="M -114 -75 Q -106 -228 0 -234 Q 106 -228 114 -75 Q 0 -106 -114 -75 Z" fill={CAP} />
          <path d="M -114 -75 Q 0 -106 114 -75 L 116 -44 Q 0 -76 -116 -44 Z" fill={CAP2} />
        </g>
      )}
    {breath && <Breath t={t} x={-90} y={-60} s={0.9} every={2.9} seed={1.3} dir={-1} />}
  </g>
);

// A close face for Maa (front), from MaaClose: pallu round the face. slip 0..1: the pallu slides back off her
// head and the parting shows: no sindoor in it. cry 0..1: tears and a trembling mouth. eyes: 1 open, 0 shut.
const MaaFace: React.FC<{ t: number; talk: number; slip?: number; cry?: number; eyes?: number }> = ({ t, talk, slip = 0, cry = 1, eyes = 1 }) => {
  const mo = talk * (0.3 + 0.7 * Math.abs(noise2D('mfm', t * 7, 0))), q = ease(slip), tr = noise2D('mft', t * 9, 0) * 2 * cry;
  return (
    <g transform={`translate(${tr} 0)`}>
      {/* Pallu around the face, over the shoulders; slides back by q. */}
      <path d="M 170 1920 Q 160 1300 230 900 Q 280 520 540 480 Q 800 520 850 900 Q 920 1300 910 1920 Z" fill={SAREE} />
      <ellipse cx={540} cy={930} rx={210} ry={260} fill="#9a6a54" />
      {/* Her hair: centre parting, pulled back, a little wet. The parting is bare (no sindoor). */}
      <path d="M 320 820 Q 320 560 540 540 Q 760 560 760 820 Q 660 690 548 690 Q 430 692 320 820 Z" fill="#0f0c0a" />
      <path d="M 541 544 L 545 694" stroke="#a07862" strokeWidth={10} strokeLinecap="round" opacity={0.95} />
      {/* The pallu over the head (forehead low) — sliding back off her head and out of frame. */}
      <g transform={`translate(0 ${-q * 520})`} opacity={1 - q}>
        <path d="M 300 840 Q 320 560 540 540 Q 760 560 780 840 Q 660 700 540 700 Q 420 700 300 840 Z" fill={SAREE} />
        <path d="M 300 840 Q 420 700 540 700 Q 660 700 780 840" stroke={SAREE_EDGE} strokeWidth={8} fill="none" opacity={0.5} />
      </g>
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <path d={`M ${540 + sd * 30} 820 Q ${540 + sd * 90} ${806 - cry * 10} ${540 + sd * 150} 830`} stroke="#2a160e" strokeWidth={9} fill="none" strokeLinecap="round" />
          {eyes > 0.5
            ? (
              <g>
                <path d={`M ${540 + sd * 40} 880 Q ${540 + sd * 92} 850 ${540 + sd * 146} 880 Q ${540 + sd * 92} 904 ${540 + sd * 40} 880 Z`} fill="#ece4d6" />
                <circle cx={540 + sd * 92} cy={880} r={19} fill="#1a0e08" />
                <circle cx={540 + sd * 86} cy={873} r={6} fill="#fff" opacity={0.7} />
              </g>
            )
            : <path d={`M ${540 + sd * 44} 884 Q ${540 + sd * 92} 900 ${540 + sd * 142} 884`} stroke="#1a0e08" strokeWidth={7} fill="none" />}
          <path d={`M ${540 + sd * 100} 906 Q ${540 + sd * 116} 990 ${540 + sd * 104} ${1060 + 14 * Math.sin(t * 1.5 + sd)}`} stroke="#d8e8ff" strokeWidth={7} fill="none" opacity={0.35 + 0.35 * cry} />
        </g>
      ))}
      <path d="M 540 880 Q 528 960 520 990 Q 540 1004 560 990" stroke="#5a3424" strokeWidth={6} fill="none" />
      <path d={`M 490 ${1074 + cry * 6} Q 540 ${1062 + mo * 18 - cry * 8} 590 ${1074 + cry * 6}`} stroke="#5a2a24" strokeWidth={10} fill="none" strokeLinecap="round" />
      {mo > 0.2 && <ellipse cx={540} cy={1074} rx={30} ry={mo * 12} fill="#2a0c0a" />}
      <Breath t={t} x={540} y={1070} s={0.9} every={3.0} seed={1.2} />
    </g>
  );
};

// ---------- The truth (evening, lamplight) ----------

// Wide: Papa on the cot edge by the window, head bowed; Maa in the doorway (right) with the kalash; Manu from
// behind in the foreground (cap), Chutki's small head beside him. manuGo: Manu leaning toward Papa.
export const TruthRoom: React.FC<{ t: number; p: number; manuGo?: number }> = ({ t, p, manuGo = 0 }) => (
  <Zoom z={1.02 + p * 0.06} cx={540} cy={1150}>
    <RoomBg t={t} id="tr" dusk={0.35} lamp={0.85} />
    <Glow id="trg" cx={150} cy={1200} r={900} opacity={0.22} />
    {/* Papa's cot under the window, Papa sitting on its edge. */}
    <g transform="translate(320 1330)"><Khaat w={560} /></g>
    <PapaSitting x={360} y={1320} s={0.95} bow={1} />
    {/* The doorway (right) open on the stairwell; Maa in it. */}
    <rect x={700} y={520} width={220} height={860} fill="#050506" />
    <g transform="translate(810 1390) scale(0.95)"><MaaStanding t={t} id="trm" /></g>
    {/* Manu and Chutki, foreground, from behind. */}
    <ManuBack x={lerp(620, 560, manuGo)} y={1700} s={1.15} t={t} />
    <g transform="translate(830 1780)">
      <ellipse cx={0} cy={0} rx={70} ry={78} fill="#0f0c0a" />
      {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 60} 0 Q ${sd * 74} 80 ${sd * 66} 150`} stroke="#0f0c0a" strokeWidth={22} strokeLinecap="round" fill="none" />)}
      <path d="M -110 220 Q -100 90 0 80 Q 100 90 110 220 Z" fill="#5a2034" />
      <Breath t={t} x={-60} y={10} s={0.5} every={2.6} seed={0.4} dir={-1} />
    </g>
    <rect width={1080} height={1920} fill="#000" opacity={0.12} />
  </Zoom>
);

// Close: Maa crying (MaaFace) in the doorway's lamplight. slip: the pallu slides back.
export const MaaTruth: React.FC<{ t: number; talk: number; slip?: number; z?: number }> = ({ t, talk, slip = 0, z = 1 }) => (
  <Zoom z={z} cx={540} cy={860}>
    <rect width={1080} height={1920} fill="#0a0809" />
    <Glow id="mtg" cx={540} cy={1500} r={900} opacity={0.32} />
    <MaaFace t={t} talk={talk} slip={slip} cry={1} />
    <rect width={1080} height={1920} fill="#000" opacity={0.18} />
  </Zoom>
);

// Close on the kalash in her hands: red cloth, and on it in yellow ink "स्व. अरविंद मिश्रा". p pushes in.
export const KalashName: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const fl = 0.85 + 0.15 * noise2D('kn', t * 6, 0);
  return (
    <Zoom z={1.05 + p * 0.18} cx={540} cy={1000}>
      <rect width={1080} height={1920} fill="#08070a" />
      <Glow id="kng" cx={300} cy={1400} r={900} opacity={0.38 * fl} />
      <path d="M 60 1920 Q 120 1300 260 1180 L 820 1180 Q 960 1300 1020 1920 Z" fill={SAREE} />
      <g transform="translate(540 1000)">
        <ellipse cx={0} cy={40} rx={330} ry={300} fill="#6a3a1e" />
        <path d="M -330 20 Q -300 -270 0 -290 Q 300 -270 330 20 Q 240 140 0 156 Q -240 140 -330 20 Z" fill="#8a1218" />
        <path d="M -330 20 Q -240 140 0 156 Q 240 140 330 20" stroke="#b08a3a" strokeWidth={16} fill="none" />
        <rect x={-110} y={-380} width={220} height={110} rx={16} fill="#5a3218" />
        <path d="M -130 -300 Q 0 -270 130 -300" stroke="#d8c890" strokeWidth={10} fill="none" />
        <text x={0} y={-40} textAnchor="middle" fontFamily={FONT.pen} fontWeight={700} fontSize={84} fill="#f2d27a" opacity={0.92}>स्व. अरविंद</text>
        <text x={0} y={60} textAnchor="middle" fontFamily={FONT.pen} fontWeight={700} fontSize={84} fill="#f2d27a" opacity={0.92}>मिश्रा</text>
        {[-1, 1].map((sd) => (
          <g key={sd}>
            <ellipse cx={sd * 320} cy={60} rx={76} ry={98} fill="#9a7a62" />
            {[0, 1, 2, 3].map((k) => <rect key={k} x={sd > 0 ? 240 : -290} y={-10 + k * 46} width={50} height={36} rx={18} fill="#a8866c" />)}
          </g>
        ))}
      </g>
      <rect width={1080} height={1920} fill="#000" opacity={0.15} />
    </Zoom>
  );
};

// Close on Manu (cap pulled low) facing us; Maa's two hands lift the cap off: under it a freshly shaved head.
// off 0..1.
export const TopiOff: React.FC<{ t: number; off: number }> = ({ t, off }) => {
  const q = ease(off);
  return (
    <Zoom z={1.08} cx={540} cy={900}>
      <rect width={1080} height={1920} fill="#08090c" />
      <Glow id="tog" cx={540} cy={1500} r={900} opacity={0.3} />
      <ManFace cx={540} cy={960} s={1.5} t={t} id="tom" pal="warm" eyes="wide" look={0} hair="#3a2c24" shadow={0.25} />
      {/* Under the cap: no hair, a freshly shaved scalp (skin with a grey-brown stubble shadow). */}
      <path d="M 300 900 Q 296 640 540 620 Q 784 640 780 900 Q 660 836 540 832 Q 420 836 300 900 Z" fill="#8a6450" />
      <path d="M 300 900 Q 296 640 540 620 Q 784 640 780 900 Q 660 836 540 832 Q 420 836 300 900 Z" fill="#3a2c24" opacity={0.3} />
      <ellipse cx={480} cy={700} rx={110} ry={44} fill="#b08a70" opacity={0.35} />
      {/* The cap, lifting up and away in her hands. */}
      <g transform={`translate(${540 + q * 60} ${960 - q * 520}) scale(1.5) rotate(${q * 14})`}><Cap /></g>
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${540 + sd * 250 + q * 60} ${760 - q * 520}) rotate(${sd * 30})`}>
          <rect x={-46} y={-260} width={92} height={240} rx={40} fill={SAREE} />
          <ellipse cx={0} cy={0} rx={52} ry={40} fill="#9a7a62" />
        </g>
      ))}
      <Breath t={t} x={540} y={1150} s={1.1} every={2.8} seed={0.4} />
      <rect width={1080} height={1920} fill="#000" opacity={0.15} />
    </Zoom>
  );
};

// Papa on the cot edge by the window, close: he raises his head to Manu and smiles, a little. lift 0..1.
export const PapaSmile: React.FC<{ t: number; lift: number }> = ({ t, lift }) => (
  <Zoom z={1.06} cx={560} cy={940}>
    <rect width={1080} height={1920} fill="#0c0d12" />
    <rect x={-40} y={300} width={360} height={900} fill="#18223a" />
    <g stroke="#05060a" strokeWidth={16}>{[0, 1, 2].map((k) => <path key={k} d={`M ${40 + k * 110} 300 V 1200`} />)}</g>
    <Glow id="psg" cx={860} cy={1500} r={900} opacity={0.3} />
    <ManFace cx={600} cy={lerp(1010, 930, ease(lift))} s={1.45} t={t} id="psf" pal="warm" look={lerp(0.2, -0.1, lift)} old hair={PAPA_HAIR} tilt={lerp(16, 0, ease(lift))} smile={ease(lift) * 0.55} shadow={0.3} />
    <rect width={1080} height={1920} fill="#0a1424" opacity={0.2} />
  </Zoom>
);

// Chutki close in the lamplit room (no pole). talk.
export const ChutkiRoom: React.FC<{ t: number; talk: number }> = ({ t, talk }) => {
  const mo = talk * (0.4 + 0.6 * Math.abs(noise2D('chr', t * 8, 0)));
  return (
    <Zoom z={1.02} cx={540} cy={940}>
      <rect width={1080} height={1920} fill="#0b0b0e" />
      <Glow id="chg" cx={200} cy={1400} r={1000} opacity={0.32} />
      <path d="M 120 1920 Q 160 1420 360 1330 Q 540 1290 720 1330 Q 920 1420 960 1920 Z" fill="#6a2034" />
      <ellipse cx={540} cy={960} rx={250} ry={280} fill="#8a5c44" />
      <path d="M 280 930 Q 280 640 540 630 Q 800 640 800 930 Q 690 780 540 774 Q 390 780 280 930 Z" fill="#0f0c0a" />
      <path d="M 540 640 L 540 760" stroke="#2a2420" strokeWidth={6} />
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <path d={`M ${540 + sd * 250} 880 Q ${540 + sd * 320} 1150 ${540 + sd * 280} 1420`} stroke="#0f0c0a" strokeWidth={70} strokeLinecap="round" fill="none" />
          <circle cx={540 + sd * 282} cy={1420} r={34} fill="#a0141c" />
          <ellipse cx={540 + sd * 95} cy={930} rx={58} ry={42} fill="#e8e2d6" />
          <circle cx={540 + sd * 95} cy={932} r={28} fill="#1a0e08" />
          <circle cx={540 + sd * 95 - 10} cy={922} r={8} fill="#fff" opacity={0.7} />
          <path d={`M ${540 + sd * 150} 908 Q ${540 + sd * 100} 880 ${540 + sd * 40} 900`} stroke="#120a06" strokeWidth={8} fill="none" />
        </g>
      ))}
      <path d="M 520 1000 Q 540 1040 560 1000" stroke="#4a2a1c" strokeWidth={8} fill="none" />
      <ellipse cx={540} cy={1110} rx={40} ry={8 + mo * 30} fill="#2a0c0a" />
      <Breath t={t} x={540} y={1110} s={1} every={2.6} seed={0.8} />
      <rect width={1080} height={1920} fill="#000" opacity={0.15} />
    </Zoom>
  );
};

// ---------- याद (graded sepia by the composition) ----------

// Lucknow, the morning: Papa's face on the pillow, eyes shut; Maa's hands on his chest, shaking him. shake 0..1.
export const LucknowMorning: React.FC<{ t: number; shake: number }> = ({ t, shake }) => {
  const sh = Math.sin(t * 26) * 14 * shake;
  return (
    <Zoom z={1.04} cx={540} cy={900}>
      <rect width={1080} height={1920} fill="#6a6258" />
      <rect x={640} y={0} width={440} height={760} fill="#c8c0b0" />
      <rect y={1180} width={1080} height={740} fill="#e2dccf" />
      <ellipse cx={540} cy={930} rx={360} ry={150} fill="#d8d2c4" />
      <g transform={`translate(${sh * 0.3} 0)`}>
        <ManFace cx={540} cy={900} s={1.25} t={t} id="lmf" pal="warm" eyes="closed" old hair={PAPA_HAIR} headOnly />
      </g>
      <path d="M -40 1220 Q 540 1120 1120 1220 L 1120 1960 L -40 1960 Z" fill="#cfc8b8" />
      {[-1, 1].map((sd) => <Hand key={sd} x={540 + sd * 200 + sh} y={1460} rot={sd * -24} s={1.3} skin="#9a7a62" sleeve={SAREE} />)}
    </Zoom>
  );
};

// The truth of the van: its back, inside: a body under a white sheet on blocks of ice, a marigold garland, frost on
// the small rear windows, cold vapour lifting off the ice. p pushes in.
export const VanTruth: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <Zoom z={1.04 + p * 0.12} cx={540} cy={1100}>
    <rect width={1080} height={1920} fill="#2a2c30" />
    {/* Van walls and roof, the two frosted rear windows. */}
    <path d="M 0 0 L 1080 0 L 1080 420 Q 540 360 0 420 Z" fill="#3a3c40" />
    {[200, 640].map((x) => <rect key={x} x={x} y={500} width={240} height={220} rx={16} fill="#dfe6ee" opacity={0.85} />)}
    {[200, 640].map((x) => <rect key={`f${x}`} x={x + 10} y={510} width={220} height={200} rx={12} fill="#f4f6f8" opacity={0.5 + 0.2 * noise2D(`vtw${x}`, t, 0)} />)}
    {/* Ice blocks, the body on them. */}
    {[0, 1, 2, 3].map((k) => (
      <g key={k}>
        <rect x={120 + k * 210} y={1240} width={200} height={170} rx={10} fill="#bcd0e2" />
        <rect x={130 + k * 210} y={1250} width={180} height={40} rx={6} fill="#e8f2fa" opacity={0.7} />
      </g>
    ))}
    <path d="M 100 1250 Q 150 1060 340 1040 Q 560 1010 780 1050 Q 960 1070 990 1250 Z" fill="#ecebe4" />
    <path d="M 170 1110 Q 210 1000 300 1010 Q 330 1080 300 1130 Z" fill="#e2e0d8" />
    <path d="M 340 1050 Q 560 1030 780 1060" stroke="#c8c4b8" strokeWidth={6} fill="none" />
    {Array.from({ length: 14 }).map((_, k) => {
      const u = k / 13;
      return <circle key={k} cx={lerp(260, 900, u)} cy={1080 + Math.sin(u * Math.PI) * -30} r={14} fill={k % 3 ? '#e8801a' : '#f2c12e'} />;
    })}
    {Array.from({ length: 6 }).map((_, i) => {
      const ph = (t * 0.25 + i / 6) % 1;
      return <ellipse key={i} cx={160 + i * 150 + Math.sin(ph * 5 + i) * 30} cy={1240 - ph * 300} rx={40 + ph * 70} ry={16 + ph * 30} fill="#e8f0f8" opacity={(1 - ph) * 0.3} />;
    })}
    <rect y={1410} width={1080} height={510} fill="#1e2024" />
  </Zoom>
);

// The mundan at the ghat: the back of a young head, half shaved, the barber's razor; dark hair falling. p 0..1.
export const Mundan: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <Zoom z={1.1} cx={540} cy={960}>
    <rect width={1080} height={1920} fill="#5a5048" />
    {Array.from({ length: 8 }).map((_, i) => <rect key={i} y={1100 + i * 110} width={1080} height={110} fill={i % 2 ? '#4a4038' : '#544a40'} />)}
    <path d="M 220 1920 Q 240 1460 420 1380 Q 540 1340 660 1380 Q 840 1460 860 1920 Z" fill="#e8e2d4" />
    {/* The back of his head: shaved skin on the left of the razor line, his hair still on the right. */}
    <defs><clipPath id="mdc"><rect x={lerp(330, 700, p)} y={700} width={600} height={800} /></clipPath></defs>
    {[-1, 1].map((sd) => <ellipse key={sd} cx={540 + sd * 250} cy={1080} rx={34} ry={60} fill="#7a5a44" />)}
    <ellipse cx={540} cy={1060} rx={250} ry={290} fill="#7a5a44" />
    <ellipse cx={500} cy={940} rx={120} ry={80} fill="#9a7a62" opacity={0.35} />
    <ellipse cx={540} cy={1050} rx={256} ry={296} fill="#141210" clipPath="url(#mdc)" />
    <path d="M 300 1290 Q 540 1360 780 1290 L 780 1330 Q 540 1400 300 1330 Z" fill="#6a4a38" />
    <g transform={`translate(${lerp(330, 700, p)} ${1000 + Math.sin(t * 9) * 30}) rotate(-30)`}>
      <rect x={-12} y={-160} width={24} height={160} fill="#c8c8c8" />
      <Hand x={0} y={40} rot={170} s={1.1} skin="#5a4030" />
    </g>
    {Array.from({ length: 12 }).map((_, i) => {
      const ph = (t * 0.6 + i / 12) % 1;
      return <path key={i} d={`M ${lerp(320, 720, p) + (i % 4) * 20} ${1100 + ph * 700} q 10 20 0 40`} stroke="#141210" strokeWidth={4} fill="none" opacity={1 - ph} />;
    })}
  </Zoom>
);

// Waking in the room: from the pillow looking up, Papa sitting at the head of the bed, bending over, smiling.
export const SirhaanePapa: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <Zoom z={1.02 + p * 0.08} cx={540} cy={900}>
    <rect width={1080} height={1920} fill="#1a1612" />
    <Glow id="spg" cx={900} cy={300} r={900} opacity={0.28} />
    <g transform="rotate(180 540 860)">
      <ManFace cx={540} cy={860} s={1.55} t={t} id="spf" pal="warm" eyes="open" look={0} old hair={PAPA_HAIR} smile={0.6} />
    </g>
    <path d="M -40 1600 Q 540 1480 1120 1600 L 1120 1960 L -40 1960 Z" fill="#8a8478" opacity={0.6} />
  </Zoom>
);

// ---------- Payoff ----------

// P2's morning through Maa's eyes: the cot edge by the window EMPTY, the thali with its diya laid before nobody, and
// Manu (cap, from behind) talking to the empty place. A cold wash over it.
export const ThaaliEmpty: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <Zoom z={1.02 + p * 0.06} cx={540} cy={1100}>
    <rect width={1080} height={1920} fill="#2a2a2c" />
    <rect y={1420} width={1080} height={500} fill="#1e1a16" />
    <rect x={40} y={520} width={300} height={440} fill="#9aa0a6" />
    <g stroke="#2a2420" strokeWidth={12}>{[0, 1, 2, 3].map((k) => <path key={k} d={`M ${90 + k * 66} 520 V 960`} />)}<path d="M 40 670 H 340 M 40 820 H 340" /></g>
    <rect x={40} y={520} width={300} height={440} fill="none" stroke="#3a2614" strokeWidth={24} />
    {/* The cot edge: nobody on it. */}
    <rect x={240} y={1200} width={420} height={40} fill="#4a321c" />
    <rect x={250} y={1236} width={26} height={190} fill="#3a2614" />
    <path d="M 270 1196 Q 420 1180 640 1196" stroke="#5a5a62" strokeWidth={10} fill="none" opacity={0.6} />
    {/* The thali before the empty place. */}
    <g transform="translate(470 1460)">
      <ellipse cx={0} cy={0} rx={130} ry={34} fill="#b08a3a" />
      <ellipse cx={0} cy={-4} rx={112} ry={26} fill="#c9a050" />
      <ellipse cx={-40} cy={-10} rx={44} ry={12} fill="#d8b878" />
      <ellipse cx={30} cy={-12} rx={26} ry={10} fill="#8a5a1a" />
      <ellipse cx={74} cy={-10} rx={16} ry={6} fill="#6a3a1a" />
      <path d="M 74 -14 C 68 -24 70 -38 74 -50 C 78 -38 80 -24 74 -14 Z" fill="#ffcf6a" opacity={0.85 + 0.15 * noise2D('the', t * 6, 0)} />
    </g>
    {/* Manu at the right, from behind, turned to the empty cot, talking to it. */}
    <ManuBack x={820} y={1560} s={1.0} t={t} />
    <rect width={1080} height={1920} fill="#0a1a40" opacity={0.32} />
    <rect width={1080} height={1920} fill="#000" opacity={0.06} />
  </Zoom>
);

// P4's night video, brightened: the far corner cot is empty, its sheet flat; Chutki at its foot, her hands round
// nothing. Green night vision, the camera UI.
const NV = { bg: '#020a04', dark: '#05160a', mid: '#0f3416', soft: '#1f5a26', light: '#4e9a52', hi: '#c4f7bd' };
export const FootageLit: React.FC<{ t: number; frame: number; t0: number; lit: number }> = ({ t, frame, t0, lit }) => (
  <g>
    <rect width={1080} height={1920} fill={NV.bg} />
    <rect width={1080} height={1920} fill={NV.mid} opacity={0.4 + lit * 0.35} />
    {/* Floor and walls from high up. */}
    <polygon points="0,700 1080,620 1080,1920 0,1920" fill={NV.dark} opacity={0.8} />
    <rect x={860} y={560} width={180} height={700} fill={NV.soft} opacity={0.6} />
    {/* Papa's cot in the far corner: empty, the sheet flat. */}
    <g transform="translate(640 760) scale(0.7)">
      <rect x={-300} y={-20} width={600} height={40} fill={NV.light} />
      {[-1, 1].map((sd) => <rect key={sd} x={sd * 280 - 12} y={0} width={24} height={140} fill={NV.soft} />)}
      <path d="M -290 -20 Q 0 -40 290 -20 L 290 0 L -290 0 Z" fill={NV.hi} opacity={0.5 + lit * 0.3} />
      <rect x={-290} y={-60} width={120} height={40} rx={18} fill={NV.light} />
    </g>
    {/* Chutki at its foot, small, her hands round nothing. */}
    <g transform="translate(900 900) scale(0.6)">
      <path d="M -60 0 Q -70 -200 0 -230 Q 70 -200 60 0 Z" fill={NV.soft} />
      <circle cx={0} cy={-270} r={50} fill={NV.light} />
      <path d="M -40 -150 Q -120 -120 -150 -60 M 40 -150 Q -60 -100 -120 -40" stroke={NV.light} strokeWidth={16} fill="none" strokeLinecap="round" />
    </g>
    <Ash t={t} n={30} color={NV.hi} opacity={0.25} speed={0.4} />
    <FootageUI t={t} t0={t0} clock={[2, 51, 7]} cam="CAM 1" date="19-01-2026" frame={frame} />
  </g>
);

// The register again, under the lantern: the burnt strip falls away (clear 0..1) and the column heads show:
// "मृतक" over the stained name, now readable: "अरविंद मिश्रा"; and over Manu's name (the old red line from Part 3):
// "मुखाग्नि", which gets a red ring (ring 0..1). p pushes in.
export const RegisterTruth: React.FC<{ t: number; p: number; clear: number; ring: number }> = ({ t, p, clear, ring }) => {
  const fl = 0.8 + 0.2 * noise2D('rtl', t * 6, 0), c = ease(clear);
  return (
    <Zoom z={1.1 + p * 0.2} cx={560} cy={960}>
      <rect width={1080} height={1920} fill="#0b0805" />
      <rect x={0} y={1500} width={1080} height={420} fill="#2a1a0e" />
      <Glow id="rtg" cx={160} cy={500} r={1100} opacity={0.3 * fl} />
      <g transform="rotate(-4 540 1050)">
        <path d="M 120 520 L 960 500 L 990 1580 L 100 1600 Z" fill="#d9c9a0" />
        <path d="M 540 510 L 545 1590" stroke="#8a7a58" strokeWidth={6} />
        {/* The column heads (under where the burnt strip was). */}
        <text x={320} y={620} textAnchor="middle" fontFamily={FONT.pen} fontWeight={700} fontSize={58} fill="#2a1a0e" opacity={c}>मृतक</text>
        <text x={760} y={612} textAnchor="middle" fontFamily={FONT.pen} fontWeight={700} fontSize={58} fill="#2a1a0e" opacity={c}>मुखाग्नि</text>
        {ring > 0 && <ellipse cx={760} cy={594} rx={150} ry={56} fill="none" stroke="#c0141c" strokeWidth={9} strokeDasharray={`${ring * 700} 1000`} />}
        {/* The burnt strip, falling away. */}
        <g transform={`translate(0 ${c * 420}) rotate(${c * 8} 540 560)`} opacity={1 - c}>
          <path d="M 110 510 L 970 490 L 975 640 Q 900 600 840 650 Q 760 590 680 640 Q 600 600 520 655 Q 430 600 360 650 Q 280 605 200 645 Q 150 615 112 640 Z" fill="#120a05" />
          <path d="M 112 640 Q 150 615 200 645 Q 280 605 360 650 Q 430 600 520 655 Q 600 600 680 640 Q 760 590 840 650 Q 900 600 975 640" stroke="#ff7a2a" strokeWidth={4} fill="none" opacity={0.55 * fl} />
        </g>
        {Array.from({ length: 15 }).map((_, r) => (
          <g key={r}>
            <path d={`M 130 ${700 + r * 58} L 960 ${690 + r * 58}`} stroke="#9a8a66" strokeWidth={2} />
            {r !== 7 && [0, 1].map((cc) => (
              <path key={cc} d={`M ${150 + cc * 420} ${690 + r * 58} q 20 -14 40 0 t 40 0 t 40 0 t 40 0 t 40 -4 t 40 4 t 30 0`} stroke="#2a2016" strokeWidth={3} fill="none" opacity={0.75} />
            ))}
          </g>
        ))}
        {/* Row 7: the stain fades… Papa's name. And Manu's, with Part 3's red line through it. */}
        <ellipse cx={300} cy={1092} rx={150} ry={34} fill="#6b5232" opacity={0.75 * (1 - c)} />
        <text x={180} y={1102} fontFamily={FONT.pen} fontWeight={700} fontSize={60} fill="#1a120b" opacity={c}>अरविंद मिश्रा</text>
        <text x={600} y={1102} fontFamily={FONT.pen} fontWeight={700} fontSize={64} fill="#1a120b">मनु मिश्रा</text>
        <path d="M 590 1080 L 900 1074" stroke="#c0141c" strokeWidth={9} strokeLinecap="round" opacity={0.75} />
      </g>
      <rect width={1080} height={1920} fill="#000" opacity={0.18} />
    </Zoom>
  );
};

// ---------- The fifth night ----------

// The bier in the middle of the room (three hooded bearers, the front-right corner empty, its pole on the floor),
// lantern low. gust 0..1: the shroud's head end lifts in a gust. z pushes in.
export const ArthiRoom: React.FC<{ t: number; gust: number; z?: number }> = ({ t, gust, z = 1 }) => {
  const g = ease(gust);
  return (
    <Zoom z={z} cx={540} cy={1180}>
      <RoomBg t={t} id="ar" dusk={0} lamp={0.6} />
      <rect width={1080} height={1920} fill="#000" opacity={0.25} />
      <Glow id="arg" cx={540} cy={1250} r={700} opacity={0.15} color="#9fb4d6" />
      <g transform="translate(560 1640) scale(0.95)">
        {/* Two bearers behind. */}
        <g transform="translate(-180 -120) scale(0.72)"><Bearer id="arb" lift={0.2} light={0.5} /></g>
        <g transform="translate(260 -120) scale(0.72)"><Bearer id="arc" lift={0.2} light={0.5} /></g>
        {/* The frame and the shroud, a body under it; the head end (left) lifting. */}
        <path d="M -380 -330 L 360 -330" stroke="#6b5030" strokeWidth={16} strokeLinecap="round" />
        <path d="M -380 -250 L 300 -250 L 380 -40" stroke="#6b5030" strokeWidth={16} strokeLinecap="round" />
        <rect x={-360} y={-330} width={700} height={80} fill="#3a2a18" />
        <path d="M -340 -330 Q -300 -420 -120 -420 Q 120 -440 330 -400 Q 360 -360 330 -330 Z" fill="#e9e5d8" />
        <g transform={`rotate(${-g * 38} -120 -400)`}>
          <path d="M -340 -330 Q -330 -440 -150 -440 L -120 -400 Q -250 -390 -300 -330 Z" fill="#f2efe6" />
        </g>
        {g > 0.2 && <ellipse cx={-260} cy={-392} rx={56} ry={34} fill="#9a8a7a" opacity={g} />}
        {Array.from({ length: 12 }).map((_, k) => <circle key={k} cx={-240 + k * 50} cy={-410 - Math.sin((k / 11) * Math.PI) * 20} r={10} fill={k % 3 ? '#e8801a' : '#f2c12e'} />)}
        {/* The front-left bearer, nearest. */}
        <g transform="translate(-430 0) scale(0.85)"><Bearer id="ara" lift={0.2} light={0.6} /></g>
      </g>
      <Ash t={t} n={40} opacity={0.4} />
    </Zoom>
  );
};

// The face under the lifted shroud, close: chandan across the brow, eyes shut, skin gone pale. morph 0..1: for a
// moment it is a young face (Manu's)… then it is Papa (salt-and-pepper, the moustache).
export const KafanFace: React.FC<{ t: number; morph: number; z?: number }> = ({ t, morph, z = 1 }) => {
  const m = ease(morph);
  return (
    <Zoom z={z} cx={540} cy={940}>
      {/* The shroud all round, turned back from the face: soft folds. */}
      <rect width={1080} height={1920} fill="#9a958a" />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${-40 + i * 140} -40 Q ${40 + i * 140} 900 ${-20 + i * 140} 1960`} stroke="#7a766c" strokeWidth={26} fill="none" opacity={0.35} />)}
      <ellipse cx={540} cy={960} rx={330} ry={400} fill="#5a5650" opacity={0.6} />
      <Glow id="kfg" cx={540} cy={900} r={800} opacity={0.3} color="#e8e4da" />
      <g opacity={1 - m}><ManFace cx={540} cy={960} s={1.6} t={t} id="kfy" pal="warm" eyes="closed" hair="#3a2c24" headOnly /></g>
      <g opacity={m}><ManFace cx={540} cy={960} s={1.6} t={t} id="kfo" pal="warm" eyes="closed" old hair={PAPA_HAIR} headOnly /></g>
      {/* Chandan: three pale lines across the brow, a dot of sindoor. */}
      {[0, 1, 2].map((k) => <path key={k} d={`M ${420 + k * 4} ${742 + k * 22} Q 540 ${730 + k * 22} ${660 - k * 4} ${742 + k * 22}`} stroke="#e8c87a" strokeWidth={9} fill="none" opacity={0.85} strokeLinecap="round" />)}
      <circle cx={540} cy={714} r={9} fill="#b02418" opacity={0.85} />
      <rect width={1080} height={1920} fill="#d8c890" opacity={0.08} />
      {/* The edge of the shroud across the chin. */}
      <path d="M -40 1920 L -40 1330 Q 300 1250 540 1290 Q 780 1250 1120 1330 L 1120 1920 Z" fill="#a8a296" />
      <path d="M -40 1330 Q 300 1250 540 1290 Q 780 1250 1120 1330" stroke="#7a766c" strokeWidth={10} fill="none" />
      <rect width={1080} height={1920} fill="#9fb4d6" opacity={0.1} />
    </Zoom>
  );
};

// Papa (as he is now) standing by the bier, looking down at his own face on it. p pushes in.
export const PretBeside: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <Zoom z={1.02 + p * 0.08} cx={540} cy={1000}>
    <rect width={1080} height={1920} fill="#07080c" />
    <Glow id="pbg" cx={540} cy={1500} r={800} opacity={0.2} color="#9fb4d6" />
    {/* Papa standing, from the front, head bowed over the bier. */}
    <path d="M 340 1920 L 360 1180 Q 540 1100 720 1180 L 740 1920 Z" fill="#232a36" />
    <ManFace cx={540} cy={900} s={1.2} t={t} id="pbf" pal="phone" eyes="open" look={0} old hair={PAPA_HAIR} tilt={14} shadow={0.25} />
    {/* The bier across the bottom: the shroud turned back, his own face on it, eyes shut, chandan. */}
    <rect x={-40} y={1660} width={1160} height={60} fill="#3a2a18" />
    <path d="M -40 1680 Q 300 1560 1120 1600 L 1120 1700 L -40 1700 Z" fill="#c9c4b8" />
    <ManFace cx={300} cy={1590} s={0.6} t={t} id="pbo" pal="warm" eyes="closed" old hair={PAPA_HAIR} headOnly />
    {[0, 1].map((k) => <path key={k} d={`M ${256} ${1528 + k * 11} Q 300 ${1522 + k * 11} 344 ${1528 + k * 11}`} stroke="#e8c87a" strokeWidth={5} fill="none" />)}
    <rect y={1720} width={1080} height={200} fill="#050506" />
    <Ash t={t} n={30} opacity={0.35} />
  </Zoom>
);

// ⚡ The three draw the cloth off their faces: burnt skin, cracked like ash, ember-red eyes. lift 0..1: the cloth
// sliding back; calm 0..1: the glare settles (they did not come to frighten).
export const BurntFaces: React.FC<{ t: number; lift: number; calm: number }> = ({ t, lift, calm }) => {
  const q = ease(lift), glow = 0.9 - calm * 0.5;
  const face = (x: number, y: number, s: number, id: string) => (
    <g key={id} transform={`translate(${x} ${y}) scale(${s})`}>
      {/* Kurta shoulders. */}
      <path d="M -260 420 Q -250 200 -120 160 Q 0 140 120 160 Q 250 200 260 420 Z" fill="#a8a294" />
      {/* The burnt head. */}
      <ellipse cx={0} cy={0} rx={130} ry={160} fill="#2a1c16" />
      {Array.from({ length: 9 }).map((_, k) => <path key={k} d={`M ${-100 + k * 26} ${-120 + (k % 3) * 40} l ${10 + (k % 2) * 14} ${40 + (k % 3) * 20} l ${-14} ${30}`} stroke="#6a5a50" strokeWidth={3} fill="none" opacity={0.7} />)}
      <ellipse cx={-30} cy={-60} rx={50} ry={34} fill="#4a3a32" opacity={0.6} />
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <ellipse cx={sd * 48} cy={-10} rx={30} ry={22} fill="#050304" />
          <circle cx={sd * 48} cy={-10} r={9} fill="#ff4a10" opacity={glow + 0.1 * noise2D(`${id}e${sd}`, t * 5, 0)} />
          <Glow id={`${id}g${sd}`} cx={sd * 48} cy={-10} r={60} opacity={glow * 0.5} color="#ff4a10" />
        </g>
      ))}
      <path d="M -40 80 Q 0 70 40 80 Q 0 100 -40 80 Z" fill="#050304" />
      {/* The gamchha sliding back off the face onto the shoulders. */}
      <g transform={`translate(0 ${-q * 460})`} opacity={1 - q}>
        <path d="M -150 170 C -140 60 -140 -100 -100 -160 C -60 -210 60 -210 100 -160 C 140 -100 140 60 150 170 Q 0 150 -150 170 Z" fill="#d8d2c2" />
      </g>
    </g>
  );
  return (
    <g>
      <rect width={1080} height={1920} fill="#060507" />
      <Glow id="bfg" cx={540} cy={1100} r={900} opacity={0.18} color="#ff6a2a" />
      {face(240, 980, 0.95, 'bf1')}
      {face(840, 980, 0.95, 'bf2')}
      {face(540, 1060, 1.2, 'bf3')}
      <Ash t={t} n={60} color="#c9c0b0" opacity={0.5} />
      <rect width={1080} height={1920} fill="#000" opacity={0.12} />
    </g>
  );
};

// Papa turned toward Chutki (left), eyes gone white, one hand reaching for her. reach 0..1.
export const PapaReach: React.FC<{ t: number; reach: number; talk: number }> = ({ t, reach, talk }) => {
  const q = ease(reach);
  return (
    <Zoom z={1.04} cx={540} cy={1000}>
      <RoomBg t={t} id="pr" dusk={0} lamp={0.5} />
      <rect width={1080} height={1920} fill="#000" opacity={0.4} />
      {/* Chutki against the left wall, crying (P2's figure). */}
      <g transform="translate(210 1820) scale(1.15)">
        <Kid t={t} light={0.55} />
        <Breath t={t} x={0} y={-350} s={0.5} every={2.4} seed={0.2} />
      </g>
      {/* Papa: body toward her, head turned, eyes white. */}
      <path d="M 520 1920 L 540 1220 Q 700 1140 860 1220 L 880 1920 Z" fill="#232a36" />
      <ManFace cx={700} cy={960} s={1.1} t={t} id="prf" pal="phone" eyes="shine" look={-0.8} old hair={PAPA_HAIR} talk={talk} />
      <Glow id="pre" cx={700} cy={920} r={160} opacity={0.3} color="#eef3ff" />
      {[-1, 1].map((sd) => <ellipse key={sd} cx={700 + sd * 52} cy={918} rx={19} ry={11} fill="#f4f7ff" />)}
      <Hand x={lerp(600, 420, q)} y={lerp(1300, 1240, q)} rot={-80} s={1.3} skin="#6a5a52" sleeve="#232a36" spread={1.2} curl={0.2} />
      <rect width={1080} height={1920} fill="#0a1424" opacity={0.2} />
    </Zoom>
  );
};

// Manu steps between them: his back (the shaved head now) filling the left of the frame, Papa beyond; calm 0..1:
// the white goes out of Papa's eyes and he is Papa again.
export const ManuBetween: React.FC<{ t: number; step: number; calm: number }> = ({ t, step, calm }) => (
  <Zoom z={1.04} cx={540} cy={1000}>
    <RoomBg t={t} id="mb" dusk={0} lamp={0.55} />
    <rect width={1080} height={1920} fill="#000" opacity={0.35} />
    <path d="M 560 1920 L 580 1260 Q 720 1180 860 1260 L 880 1920 Z" fill="#232a36" />
    <ManFace cx={720} cy={1000} s={1.0} t={t} id="mbf" pal={calm > 0.5 ? 'warm' : 'phone'} eyes={calm > 0.5 ? 'open' : 'shine'} look={-0.5} old hair={PAPA_HAIR} />
    {calm < 1 && [-1, 1].map((sd) => <ellipse key={sd} cx={720 + sd * 47} cy={962} rx={17} ry={10} fill="#f4f7ff" opacity={1 - ease(calm)} />)}
    <ManuBack x={lerp(-40, 330, ease(step))} y={1520} s={1.5} bare t={t} />
    <rect width={1080} height={1920} fill="#0a1424" opacity={0.15} />
  </Zoom>
);

// Papa close, himself again: wet eyes, a smile. talk.
export const PapaSoft: React.FC<{ t: number; talk: number }> = ({ t, talk }) => (
  <Zoom z={1.06} cx={560} cy={940}>
    <rect width={1080} height={1920} fill="#0c0d12" />
    <Glow id="pfg" cx={200} cy={1400} r={900} opacity={0.32} />
    <ManFace cx={560} cy={940} s={1.5} t={t} id="pff" pal="warm" look={0} old hair={PAPA_HAIR} talk={talk} smile={talk > 0 ? 0 : 0.5} shadow={0.15} />
    {[-1, 1].map((sd) => <path key={sd} d={`M ${560 + sd * 70} 900 Q ${560 + sd * 84} 980 ${560 + sd * 76} ${1040 + 10 * Math.sin(t * 2 + sd)}`} stroke="#d8e8ff" strokeWidth={6} fill="none" opacity={0.55} />)}
    <rect width={1080} height={1920} fill="#000" opacity={0.12} />
  </Zoom>
);

// Maa, the pallu fallen, eyes shut; Papa's hand comes down and rests on her head (touch 0..1). She startles at the
// touch (eyes open a moment), then closes them again.
export const MaaFeel: React.FC<{ t: number; touch: number; startle: number }> = ({ t, touch, startle }) => {
  const q = ease(touch);
  return (
    <Zoom z={1.02} cx={540} cy={860}>
      <rect width={1080} height={1920} fill="#0a0809" />
      <Glow id="mff" cx={540} cy={1500} r={900} opacity={0.3} />
      <MaaFace t={t} talk={0} slip={1} cry={0.8} eyes={startle > 0.2 && startle < 0.8 ? 1 : 0} />
      {/* His hand, from above. */}
      <g transform={`translate(${lerp(760, 600, q)} ${lerp(-200, 560, q)}) rotate(160)`}>
        <rect x={-60} y={-500} width={120} height={500} rx={44} fill="#232a36" />
        <Hand x={0} y={60} rot={0} s={1.5} skin="#7a6458" spread={1} curl={0.3} />
      </g>
      <rect width={1080} height={1920} fill="#000" opacity={0.16} />
    </Zoom>
  );
};

// Papa lying down on the bier, sinking into the body under the shroud (his own). sink 0..1.
export const PapaLies: React.FC<{ t: number; sink: number }> = ({ t, sink }) => {
  const q = ease(sink);
  return (
    <Zoom z={1.06} cx={540} cy={1250}>
      <RoomBg t={t} id="pl" dusk={0} lamp={0.55} />
      <rect width={1080} height={1920} fill="#000" opacity={0.35} />
      <rect x={140} y={1380} width={800} height={60} fill="#3a2a18" />
      <path d="M 160 1390 Q 300 1290 540 1290 Q 800 1290 920 1390 Z" fill="#e9e5d8" />
      {/* Papa lowering himself onto it, fading into it. */}
      <g opacity={1 - q * 0.9} transform={`translate(0 ${q * 40})`}>
        {/* legs, already lying along the bier under the shroud's edge */}
        <rect x={600} y={1318} width={300} height={66} rx={33} fill="#2b3340" />
        {/* upper body: sits up on the bier, then lowers back to the left, pivoting at the hip */}
        <g transform={`rotate(${lerp(-6, -80, q)} 610 1350)`}>
          <rect x={518} y={1010} width={184} height={370} rx={86} fill="#2b3340" />
          <ellipse cx={610} cy={1052} rx={118} ry={58} fill="#2b3340" />
          <path d="M 520 1060 Q 470 1180 520 1300" stroke="#262d39" strokeWidth={56} strokeLinecap="round" fill="none" />
          <ManFace cx={610} cy={930} s={0.8} t={t} id="plf" pal="warm" eyes={q > 0.6 ? 'closed' : 'open'} old hair={PAPA_HAIR} headOnly />
        </g>
      </g>
      <Ash t={t} n={30} opacity={0.35} />
    </Zoom>
  );
};

// His feet at the end of the bier, toward the door (light under it on the right). Manu's hands come in to turn
// them (reach 0..1)… and stop (stop 0..1 withdraws them).
export const FeetStay: React.FC<{ t: number; reach: number; stop: number }> = ({ t, reach, stop }) => {
  const q = ease(reach) * (1 - ease(stop));
  return (
    <g>
      <rect width={1080} height={1920} fill="#0b0d12" />
      {/* The door on the right, lamplight under it. */}
      <rect x={800} y={200} width={280} height={1080} fill="#2a4252" />
      {Array.from({ length: 6 }).map((_, r) => <circle key={r} cx={860} cy={280 + r * 160} r={10} fill="#8a6a26" />)}
      <rect x={800} y={1270} width={280} height={14} fill="#ffd58a" opacity={0.6 * (0.85 + 0.15 * noise2D('fsu', t * 4, 0))} />
      <Glow id="fsl" cx={940} cy={1280} r={560} opacity={0.28} />
      {/* The end of the bier: shroud up to the ankles, his two bare feet, soles toward us, toes up, pointing at the door. */}
      <rect x={-40} y={1180} width={760} height={70} fill="#3a2a18" />
      <path d="M -40 1190 Q 160 880 420 900 L 470 1190 Z" fill="#cfc9bc" />
      <path d="M 120 1190 Q 220 980 420 940" stroke="#a8a296" strokeWidth={8} fill="none" />
      {[0, 1].map((k) => (
        <g key={k} transform={`translate(${560 + k * 120} ${1100 - k * 10}) scale(1.5)`}>
          <path d="M -40 60 Q -52 -10 -48 -60 Q -40 -96 0 -100 Q 40 -96 48 -60 Q 52 -10 40 60 Z" fill="#8a7a72" />
          <path d="M -48 -60 Q -40 -96 0 -100 Q 40 -96 48 -60" stroke="#ffb547" strokeWidth={4} fill="none" opacity={0.55} />
          {[[-30, -100, 9], [-14, -108, 9], [2, -112, 10], [20, -110, 11], [36, -100, 10]].map(([x, y, r], j) => <ellipse key={j} cx={x} cy={y} rx={r * 0.8} ry={r} fill="#867a7a" />)}
        </g>
      ))}
      {/* Manu's hands coming up for them… and stopping. */}
      <Hand x={lerp(500, 600, q)} y={lerp(2050, 1420, q)} rot={-12} s={1.35} skin="#b08060" sleeve="#141820" spread={1} curl={0.2} />
      <Hand x={lerp(760, 720, q)} y={lerp(2080, 1460, q)} rot={8} s={1.35} skin="#b08060" sleeve="#141820" spread={1} curl={0.2} />
      <Breath t={t} x={600} y={1860} s={1.2} every={3.0} seed={0.5} />
      <rect width={1080} height={1920} fill="#000" opacity={0.12} />
    </g>
  );
};

// ---------- Dawn ----------

const DAWN: LanePal = { sky1: '#4a5468', sky2: '#2a3242', wallL: '#22262e', wallR: '#1c2028', ground: '#181a1e', far: '#2a303c', win: '#0c0e12', ledge: '#14161a' };

// One of the four: Manu at the front-right corner, white kurta, the head freshly shaved. Feet at the origin.
const ManuBearer: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <Bearer id={id} lift={0} light={0.6} plain />
    {/* Paint the hair over as a shaved scalp. */}
    <ellipse cx={0} cy={-700} rx={70} ry={64} fill="#6a5040" />
    <ellipse cx={-14} cy={-722} rx={36} ry={22} fill="#8a6a54" opacity={0.4} />
  </g>
);

// The lane at dawn, grey-blue: the bier on FOUR shoulders now (three hooded, Manu under the fourth), going down the
// lane away from us into the fog. p 0..1: further away.
export const DawnLane: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const d = lerp(0.45, 0.72, ease(p)), s = scaleAt(d);
  return (
    <g>
      <Lane t={t} id="dl" pal={DAWN} />
      <Glow id="dlg" cx={540} cy={780} r={520} opacity={0.18} color="#c8d4ec" />
      <FogBank t={t} y={1150} id="dlf" opacity={0.45} spread={200} color="#8a96aa" />
      <g transform={`translate(540 ${GROUND(d)}) scale(${s})`}>
        <g transform="translate(-144 -180) scale(0.8)"><Bearer id="dlb" lift={0} light={0.45} /></g>
        <g transform="translate(354 -180) scale(0.8)"><Bearer id="dlc" lift={0} light={0.45} /></g>
        <path d="M -230 -536 L 0 -652" stroke="#6b5030" strokeWidth={15} strokeLinecap="round" />
        <path d="M 280 -658 L 60 -536" stroke="#6b5030" strokeWidth={15} strokeLinecap="round" />
        <polygon points="-190,-560 -40,-628 250,-640 100,-572" fill="#3a2a18" />
        <path d="M -190 -560 Q -150 -680 -40 -648 Q 105 -718 250 -650 Q 280 -610 100 -572 Q -45 -540 -190 -560 Z" fill="#e9e5d8" />
        {Array.from({ length: 12 }).map((_, k) => <circle key={k} cx={-150 + k * 32} cy={-640 - Math.sin((k / 11) * Math.PI) * 30} r={10} fill={k % 3 ? '#e8801a' : '#f2c12e'} />)}
        <g transform="translate(-320 0)"><Bearer id="dla" lift={0} light={0.5} /></g>
        <g transform="translate(240 0)"><ManuBearer id="dlm" /></g>
      </g>
      <FogBank t={t} y={1600} id="dlf2" opacity={0.35} spread={160} color="#8a96aa" />
      <Ash t={t} n={40} color="#c8ccd4" opacity={0.3} speed={0.5} />
    </g>
  );
};

// Amma at her window (no push), then her wooden shutters swing shut (close 0..1) — the first time in forty years.
export const AmmaShutters: React.FC<{ t: number; talk: number; close: number }> = ({ t, talk, close }) => {
  const q = ease(close);
  return (
    <g>
      <AmmaWindow t={t} p={0} talk={talk} look={0.2} />
      {/* Shutters over the window opening (x 250..830, y 470..1270). */}
      {[-1, 1].map((sd) => {
        const w = 290 * q;
        const x = sd < 0 ? 250 : 830 - w;
        return (
          <g key={sd}>
            <rect x={x} y={470} width={w} height={800} fill="#3a2414" />
            {w > 20 && [0, 1, 2, 3].map((k) => <rect key={k} x={x + 14} y={500 + k * 190} width={Math.max(0, w - 28)} height={150} fill="#2a1a0e" />)}
          </g>
        );
      })}
      <rect width={1080} height={1920} fill="#1a2436" opacity={0.25} />
    </g>
  );
};

// Manikarnika at dawn: the Ganga under fog, the ghat steps, embers of the night's pyres; Manu (shaved head) from
// behind at the water with the kalash, pouring. Out on the water in the fog, the four shoulders and Papa behind
// them, walking away. walk 0..1: further, fainter.
export const GangaDawn: React.FC<{ t: number; walk: number; pour: number }> = ({ t, walk, pour }) => {
  const w = ease(walk);
  return (
    <g>
      <defs>
        <linearGradient id="gds" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a4254" />
          <stop offset="60%" stopColor="#4a5262" />
          <stop offset="100%" stopColor="#2a2e36" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#gds)" />
      <rect y={820} width={1080} height={520} fill="#2a3240" />
      {[[260, 900], [620, 960], [880, 1040]].map(([x, y], i) => <ellipse key={i} cx={x + Math.sin(t + i) * 8} cy={y} rx={150} ry={5} fill="#8a96aa" opacity={0.3} />)}
      {/* Out in the fog: the bier on four shoulders and Papa walking behind. */}
      <g opacity={(1 - w) * 0.75} transform={`translate(${lerp(560, 640, w)} ${lerp(900, 820, w)}) scale(${lerp(0.16, 0.09, w)})`}>
        <g transform="translate(-320 0)"><Bearer id="gd1" lift={0} light={0.4} /></g>
        <g transform="translate(240 0)"><Bearer id="gd2" lift={0} light={0.4} /></g>
        <path d="M -400 -600 L 330 -600" stroke="#6b5030" strokeWidth={20} />
        <path d="M -380 -620 Q 0 -720 330 -620 Z" fill="#e9e5d8" />
        <g transform="translate(700 0)">
          <path d="M -90 0 L -80 -560 Q 0 -620 80 -560 L 90 0 Z" fill="#232a36" />
          <circle cx={0} cy={-660} r={80} fill={PAPA_HAIR} />
        </g>
      </g>
      <FogBank t={t} y={900} id="gdf" opacity={0.55} spread={220} color="#aab4c4" />
      {/* The steps. */}
      {Array.from({ length: 8 }).map((_, i) => <rect key={i} y={1340 + i * 80} width={1080} height={80} fill={i % 2 ? '#1c1e22' : '#22252a'} />)}
      {/* Manu at the bottom from behind: shaved head, white kurta; the kalash tipping, ash pouring into the water. */}
      <g transform="translate(540 1820)">
        <path d="M -220 120 Q -210 -120 -60 -170 Q 0 -180 60 -170 Q 210 -120 220 120 Z" fill="#cfc8b6" />
        <ellipse cx={0} cy={-260} rx={100} ry={112} fill="#6a5040" />
        <ellipse cx={-16} cy={-292} rx={50} ry={30} fill="#8a6a54" opacity={0.4} />
        <g transform={`translate(190 -200) rotate(${lerp(0, 70, ease(pour))})`}>
          <ellipse cx={0} cy={0} rx={70} ry={60} fill="#6a3a1e" />
          <path d="M -70 -6 Q -60 -60 0 -64 Q 60 -60 70 -6 Q 46 22 0 26 Q -46 22 -70 -6 Z" fill="#8a1218" />
        </g>
        {pour > 0.4 && Array.from({ length: 10 }).map((_, k) => {
          const ph = (t * 0.8 + k / 10) % 1;
          return <circle key={k} cx={260 + ph * 40 + Math.sin(k) * 10} cy={-180 + ph * 260} r={3} fill="#c8c4bc" opacity={(1 - ph) * 0.8} />;
        })}
        <Breath t={t} x={-60} y={-250} s={0.9} every={3.0} seed={0.8} dir={-1} />
      </g>
      <Ash t={t} n={30} color="#d8dce4" opacity={0.3} speed={0.4} />
    </g>
  );
};

// In the fog, Papa stops and looks back over his shoulder at us, smiles… and is gone. turn 0..1, gone 0..1.
export const PapaTurns: React.FC<{ t: number; turn: number; gone: number }> = ({ t, turn, gone }) => (
  <g>
    <rect width={1080} height={1920} fill="#3a4254" />
    <FogBank t={t} y={1100} id="ptf" opacity={0.6} spread={260} color="#aab4c4" />
    <g opacity={1 - ease(gone)}>
      {/* His back, the sweater. */}
      <path d="M 300 1920 Q 300 1360 420 1280 Q 540 1240 660 1280 Q 780 1360 780 1920 Z" fill="#232a36" />
      {turn < 0.4
        ? <ellipse cx={540} cy={1120} rx={140} ry={160} fill={PAPA_HAIR} />
        : <ManFace cx={540} cy={1120} s={1.0} t={t} id="ptm" pal="warm" look={0.6} old hair={PAPA_HAIR} smile={0.6} tilt={-6} headOnly />}
    </g>
    <FogBank t={t + 4} y={1500} id="ptf2" opacity={0.5} spread={220} color="#aab4c4" />
    <rect width={1080} height={1920} fill="#1a2232" opacity={0.25} />
  </g>
);

// ---------- The reversed rule ----------

// A stranger's room, a winter night (green-grey walls, a different door): someone asleep on a cot, feet toward the
// door. A hand reaches to turn the feet (reach 0..1), then stops (stop). The hand's owner breathes white at the
// bottom of frame; the sleeper never does.
export const StrangerRoom: React.FC<{ t: number; reach: number; stop: number; z?: number }> = ({ t, reach, stop, z = 1 }) => {
  const q = ease(reach) * (1 - 0.35 * ease(stop));
  return (
    <Zoom z={z} cx={540} cy={1200}>
      <rect width={1080} height={1920} fill="#0e1210" />
      <rect y={1400} width={1080} height={520} fill="#0a0c0a" />
      <rect x={880} y={500} width={200} height={900} fill="#3a2e22" />
      <rect x={880} y={1392} width={200} height={10} fill="#ffd58a" opacity={0.6 * (0.85 + 0.15 * noise2D('sru', t * 4, 0))} />
      <rect x={120} y={560} width={220} height={300} fill="#141c1a" />
      <g stroke="#060807" strokeWidth={8}>{[0, 1, 2].map((k) => <path key={k} d={`M ${170 + k * 60} 560 V 860`} />)}</g>
      {/* The cot and the sleeper, head left, feet right toward the door. */}
      <g transform="translate(520 1330)">
        <Khaat w={760} />
        <rect x={-360} y={-62} width={130} height={50} rx={22} fill="#6a6e76" />
        <path d="M -260 -16 Q -250 -110 -120 -100 Q 100 -90 260 -80 Q 330 -70 340 -16 Z" fill="#3c4250" />
        <ellipse cx={-280} cy={-86} rx={54} ry={46} fill="#5a4436" />
        <path d="M -330 -110 Q -290 -150 -230 -120 L -240 -90 Z" fill="#1a1612" />
        {[0, 1].map((k) => <path key={k} d={`M ${340 + k * 6} ${-40 - k * 12} q 34 -16 52 -2 q 4 16 -22 20 Z`} fill="#6e5444" />)}
      </g>
      {/* The hand reaching for the feet. */}
      <Hand x={lerp(420, 800, q)} y={lerp(2000, 1360, q)} rot={-40} s={1.3} skin="#a07858" sleeve="#20242c" spread={1} curl={0.2} />
      <Breath t={t} x={360} y={1860} s={1.2} every={3.1} seed={0.3} />
      <rect width={1080} height={1920} fill="#000" opacity={0.2} />
    </Zoom>
  );
};

// Close on the sleeper's face on the pillow, turned toward us: the eyes open (open 0..1) and look into the lens.
export const StrangerEyes: React.FC<{ t: number; open: number }> = ({ t, open }) => (
  <Zoom z={1.05 + open * 0.15} cx={540} cy={960}>
    <rect width={1080} height={1920} fill="#0a0c0b" />
    <Glow id="seg" cx={900} cy={1300} r={700} opacity={0.2} />
    <path d="M -40 1180 Q 540 1100 1120 1180 L 1120 1960 L -40 1960 Z" fill="#4a4e56" />
    <g transform="rotate(-90 540 960)">
      <ManFace cx={540} cy={960} s={1.5} t={t} id="sef" pal="phone" eyes={open > 0.5 ? 'open' : 'closed'} look={0} hair="#1a1612" shadow={0.3} headOnly />
    </g>
    <rect width={1080} height={1920} fill="#0a1424" opacity={0.25} />
  </Zoom>
);
