// Story 1, Chapter 2 "बरसी", Part 6 shots. One place: the old well at night, Maa on the rim with her back to us,
// a diya on the rim, a lantern by her feet. The well prop is Chapter 1's (lib/props3); everything new is drawn over it.
import React from 'react';
import { AbsoluteFill, interpolate, random } from 'remotion';
import { Camera, clamp, Fog } from '../lib/effects';
import { FONT } from '../lib/fonts';
import { Footprints, TapeRecorder } from '../lib/props2';
import { Well } from '../lib/props3';
import { Frame, prog, smooth, type ShotProps } from '../lib/shot-utils';
import type { Timeline } from '../lib/timeline';
import { CourtyardShot } from '../s1p1/shots';

export type { ShotProps };

// ---------- Beat times ----------
export const beats = (tl: Timeline) => {
  const seg = (id: string) => tl.seg(id);
  const js1 = seg('p6-call1').start;
  const js2 = seg('p6-dupatta').end + 1.0;
  const js3 = seg('p6-beta').end + 1.0;
  const scratch = tl.scene('cliff').start + 0.2;
  const touch = seg('p6-kiran').start - 1.9; // the last stroke cuts itself under her finger
  return { js1, js2, js3, scratch, touch };
};

// ---------- Pieces drawn over the well ----------

const Diya: React.FC<{ t: number; x?: number; y?: number; pull?: number; lit?: number; broken?: boolean }> = ({ t, x = 372, y = 1118, pull = 0, lit = 1, broken }) => {
  const fl = 1 + Math.sin(t * 17) * 0.08 + Math.sin(t * 31) * 0.05;
  // pull: the flame is dragged down toward the well mouth and hangs upside down.
  const rot = pull * 150;
  return (
    <g transform={`translate(${x} ${y})`}>
      {lit > 0 && <circle r={150} fill="#E8A33D" opacity={0.1 * lit * fl} />}
      {lit > 0 && <circle r={70} fill="#E8A33D" opacity={0.16 * lit * fl} />}
      {broken
        ? <path d="M -24 0 L -8 14 L -18 4 Z M 6 12 L 26 0 L 14 14 Z" fill="#5a3a22" />
        : <path d="M -26 0 Q 0 22 26 0 Q 0 8 -26 0 Z" fill="#6b4426" stroke="#2b1a0e" strokeWidth={2} />}
      {lit > 0 && !broken && (
        <g transform={`rotate(${rot} 0 0)`} opacity={lit}>
          <path d={`M 0 -2 Q ${-9 * fl} ${-18} 0 ${-40 * fl} Q ${9 * fl} ${-18} 0 -2 Z`} fill="#F6C567" />
          <path d={`M 0 -4 Q -4 -14 0 ${-24 * fl} Q 4 -14 0 -4 Z`} fill="#fff3d0" />
        </g>
      )}
    </g>
  );
};

const Lantern: React.FC<{ t: number; x: number; y: number; glow?: number; s?: number }> = ({ t, x, y, glow = 0.35, s = 1 }) => {
  const fl = 1 + Math.sin(t * 13) * 0.06;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={420} fill="#E8A33D" opacity={0.07 * glow * fl} />
      <circle r={200} fill="#E8A33D" opacity={0.14 * glow * fl} />
      <path d="M -18 -74 Q 0 -104 18 -74" stroke="#3a3a3a" strokeWidth={5} fill="none" />
      <rect x={-24} y={-74} width={48} height={12} rx={3} fill="#2f2f2f" />
      <rect x={-20} y={-62} width={40} height={54} rx={8} fill="#E8A33D" opacity={0.25 + 0.6 * glow} stroke="#2f2f2f" strokeWidth={4} />
      <path d={`M 0 -18 Q -6 -32 0 ${-46 * fl} Q 6 -32 0 -18 Z`} fill="#fff0c4" opacity={0.4 + 0.6 * glow} />
      <rect x={-26} y={-8} width={52} height={14} rx={3} fill="#2f2f2f" />
    </g>
  );
};

// The white-saree woman in the fog. Hair over the face (never a clear face), one wet hand raised, palm out: stopping, not calling.
const FogWoman: React.FC<{ x: number; y: number; s?: number; opacity?: number; blur?: number; lit?: number }> = ({ x, y, s = 1, opacity = 1, blur = 0, lit = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity} style={blur ? { filter: `blur(${blur}px)` } : undefined}>
    <path d="M -120 420 C -130 240 -110 60 -70 -30 C -60 -110 60 -110 70 -30 C 110 60 130 240 120 420 Z" fill={lit ? '#cfd3d8' : '#8c929c'} />
    <path d="M -70 -30 C -40 40 -30 200 -60 420 L -120 420 C -130 240 -110 60 -70 -30 Z" fill={lit ? '#aeb3ba' : '#737984'} />
    {/* hair, down over the whole face */}
    <path d="M -66 -52 C -70 -150 70 -150 66 -52 C 74 20 60 120 44 170 C 20 150 -20 150 -44 170 C -60 120 -74 20 -66 -52 Z" fill="#07080a" />
    {/* raised arm, palm toward us */}
    <path d="M 70 20 C 130 -10 160 -70 168 -130 L 196 -126 C 196 -60 160 20 96 70 Z" fill={lit ? '#b9bec5' : '#7c828c'} />
    <path d="M 160 -196 L 166 -132 L 198 -128 L 206 -190 L 196 -192 L 192 -150 L 186 -198 L 178 -198 L 178 -150 L 170 -196 Z" fill={lit ? '#9aa6a4' : '#6c7676'} />
  </g>
);

const Splash: React.FC<{ k: number }> = ({ k }) => (
  <g opacity={Math.max(0, 1 - k * 1.4)}>
    {Array.from({ length: 14 }).map((_, i) => {
      const a = -Math.PI / 2 + (random(`sp${i}`) - 0.5) * 2.2, d = 50 + k * (220 + random(`sd${i}`) * 320);
      return <ellipse key={i} cx={540 + Math.cos(a) * d * 0.9 + 80} cy={1140 + Math.sin(a) * d} rx={5 + random(`sr${i}`) * 9} ry={14 + random(`sq${i}`) * 34} fill="#020304" />;
    })}
  </g>
);

type WellSceneProps = {
  t: number; diyaPull?: number; diyaLit?: number; diyaBroken?: boolean; lantern?: number; lanternUp?: number;
  slabJump?: number; steam?: number; dark?: number; woman?: React.ReactNode; maa?: number; plankText?: number;
};

// Frame 0 and most of the reel. Slab half over the mouth (the plank), Maa on the rim with her back to us.
const WellScene: React.FC<WellSceneProps> = ({
  t, diyaPull = 0, diyaLit = 1, diyaBroken, lantern = 0.3, lanternUp = 0, slabJump = 0, steam = 0, dark = 0, woman, maa = 1, plankText = 0,
}) => (
  <g>
    <Well t={t} tod="night" slab={0.45} freshName={1} maa={0} />
    {woman}
    {/* the plank jumping: a second slab drawn over, kicked up */}
    {slabJump > 0 && (
      <g transform={`translate(${40 * slabJump} ${-170 * slabJump}) rotate(${-14 * slabJump} 690 1150)`}>
        <ellipse cx={690} cy={1146} rx={262} ry={78} fill="#4b4640" />
        <ellipse cx={690} cy={1140} rx={262} ry={78} fill="#5a544d" />
      </g>
    )}
    {plankText > 0 && (
      <text x={700} y={1150} textAnchor="middle" fontFamily={FONT.memory} fontSize={26} fill="#15120f" opacity={0.75 * plankText} transform="rotate(-4 700 1150)">रात को झाँकना मत</text>
    )}
    {steam > 0 && Array.from({ length: 5 }).map((_, i) => (
      <ellipse key={i} cx={420 + i * 34 + Math.sin(t * 1.3 + i) * 10} cy={1110 - ((t * 40 + i * 37) % 120)} rx={22} ry={34} fill="#aab4c4" opacity={0.07 * steam} />
    ))}
    {/* Maa: dark green saree, red border, brown shawl, seen from behind, head bowed */}
    <g opacity={maa} transform="translate(704 1150) scale(0.66)">
      <path d="M -160 0 C -170 -110 -150 -210 -108 -268 C -86 -300 -74 -330 -66 -362 C -56 -430 56 -430 66 -362 C 74 -330 86 -300 108 -268 C 150 -210 170 -110 160 0 Z" fill="#0d2118" stroke="#24352c" strokeWidth={4} />
      <path d="M -112 -262 C -60 -300 60 -300 112 -262 C 140 -200 150 -150 152 -110 C 60 -150 -60 -150 -152 -110 C -150 -150 -140 -200 -112 -262 Z" fill="#2a1d14" />
      <path d="M -160 0 C -164 -40 -162 -70 -158 -100 L -146 -98 C -150 -66 -152 -36 -148 0 Z M 160 0 C 164 -40 162 -70 158 -100 L 146 -98 C 150 -66 152 -36 148 0 Z" fill="#6e1414" />
    </g>
    <Diya t={t} pull={diyaPull} lit={diyaLit} broken={diyaBroken} />
    <Lantern t={t} x={846 - lanternUp * 60} y={1500 - lanternUp * 520} glow={lantern} />
    {dark > 0 && <rect width={1080} height={1920} fill="#000" opacity={dark} />}
  </g>
);

// ---------- Shots ----------

export const HookShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.0, 1.14]} origin="52% 62%" shake={3}>
    <Frame><WellScene t={t} /></Frame>
    <Fog t={t} opacity={0.3} y={1380} />
  </Camera>
);

// "पिछले चैप्टर में": the empty courtyard of Part 1, then the night well with last year's names.
export const RecapShot: React.FC<ShotProps> = (p) => {
  const cut = p.tl.seg('p6-recap-cry').start - 0.3;
  if (p.t < cut) return <AbsoluteFill style={{ filter: 'saturate(0.6) brightness(0.8)' }}><CourtyardShot {...p} end={cut} /></AbsoluteFill>;
  return (
    <AbsoluteFill style={{ filter: 'saturate(0.7)' }}>
      <Camera progress={prog(p.t, cut, p.end)} zoom={[2.0, 2.4]} origin="50% 67%" shake={5}>
        <Frame><Well t={p.t} tod="night" slab={1} freshName={1} /></Frame>
      </Camera>
    </AbsoluteFill>
  );
};

export const TapeShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const play = tl.seg('p6-nani-1').start - 0.6, stop = tl.seg('p6-nani-2').end - 0.5;
  const chew = interpolate(t, [stop, stop + 0.6], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ filter: 'sepia(0.45) saturate(0.6) brightness(0.72) contrast(1.1)' }}>
      <Camera progress={prog(t, start, end)} zoom={[1.08, 1.5]} origin="60% 53%" shake={3 + chew * 8}>
        <Frame><TapeRecorder t={t} playing={t > play && t < stop} chewed={chew} label="B · मत सुनना" /></Frame>
      </Camera>
    </AbsoluteFill>
  );
};

export const W303Shot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.0, 1.2]} origin="56% 60%" shake={3}>
    <Frame><WellScene t={t} plankText={1} lantern={0.4} /></Frame>
    <Fog t={t} opacity={0.3} y={1380} />
  </Camera>
);

// JS1: silence, slow push-in on the diya; on "माँ…" the flame is pulled down toward the well.
export const Call1Shot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const { js1 } = beats(tl);
  const pull = interpolate(t, [js1, js1 + 0.25, js1 + 1.3, js1 + 1.9], [0, 1, 1, 0], clamp);
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.5, 1.9]} origin="36% 59%" shake={t > js1 && t < js1 + 0.25 ? 16 : 3}>
      <Frame><WellScene t={t} diyaPull={pull} plankText={1} /></Frame>
      <Fog t={t} opacity={0.25} y={1400} />
    </Camera>
  );
};

export const ChupShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.5, 1.8]} origin="66% 55%" shake={4}>
    <Frame><WellScene t={t} /></Frame>
    <Fog t={t} opacity={0.25} y={1400} />
  </Camera>
);

// The sound-only scare: almost black, only the point of the diya.
export const SaansShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const back = interpolate(t, [tl.seg('p6-saans').start - 0.3, tl.seg('p6-saans').start + 0.5], [0.94, 0.55], clamp);
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.9, 2.1]} origin="64% 52%" shake={3}>
      <Frame><WellScene t={t} dark={back} lantern={0.1} /></Frame>
    </Camera>
  );
};

export const Call2Shot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.6, 2.0]} origin="50% 60%" shake={5}>
    <Frame><WellScene t={t} steam={1} plankText={1} /></Frame>
  </Camera>
);

// JS2: from the side of the well; the plank is punched up from below, black water in her face; then black.
export const Js2Shot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const { js2 } = beats(tl);
  const k = t - js2;
  if (k > 0.45 && k < 0.95) return <AbsoluteFill style={{ background: '#000' }} />;
  const jump = k > 0 ? interpolate(k, [0, 0.12, 0.45], [0, 1, 0.7], clamp) : 0;
  const settle = k > 0.95 ? interpolate(k, [0.95, 2.2], [0.5, 0], clamp) : 0;
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.7, 1.85]} origin="56% 60%" shake={k > 0 && k < 0.45 ? 34 : 4}>
      <Frame>
        <WellScene t={t} slabJump={Math.max(jump, settle)} steam={k < 0 ? 1 : 0} />
        {k > 0 && k < 0.45 && <Splash k={k / 0.45} />}
        {k > 0.95 && <ellipse cx={704} cy={1010} rx={110} ry={150} fill="#020304" opacity={0.35} />}
      </Frame>
    </Camera>
  );
};

export const ThehravShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.25, 1.45]} origin="60% 58%" shake={2}>
    <Frame><WellScene t={t} /></Frame>
    <Fog t={t} opacity={0.3} y={1400} />
  </Camera>
);

// Third call: the dark behind her right shoulder. Nobody there; a breath of mist by her ear.
export const Call3Shot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const c = tl.seg('p6-call3');
  const breath = t > c.start && t < c.end ? 0.5 + Math.sin(t * 3) * 0.5 : 0;
  const up = smooth(prog(t, tl.seg('p6-tark').end - 0.6, tl.seg('p6-tark').end + 0.8));
  return (
    <Camera progress={prog(t, start, end)} zoom={[2.3, 2.9]} origin="70% 51%" y={[0, 0]} shake={3}>
      <Frame>
        <WellScene t={t} dark={0.25} lantern={0.2} />
        <ellipse cx={792} cy={900 - up * 6} rx={34 + breath * 14} ry={22 + breath * 8} fill="#b7c2d4" opacity={0.1 * breath} />
      </Frame>
    </Camera>
  );
};

// 3.5s of heartbeat, then she answers; the camera punches with her voice.
export const AnswerShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const a = tl.seg('p6-answer').start;
  const beat = t < a ? Math.pow(Math.max(0, Math.sin((t - start) * Math.PI * 2 * 1.25)), 6) * 0.04 : 0;
  const punch = interpolate(t, [a, a + 0.1, a + 1.2], [0, 0.18, 0.05], clamp);
  return (
    <Camera progress={prog(t, start, end)} zoom={[2.2 + beat + punch, 2.0 + beat + punch]} origin="66% 52%" shake={t > a && t < a + 0.6 ? 14 : 2}>
      <Frame><WellScene t={t} dark={t < a ? 0.3 : 0.1} /></Frame>
    </Camera>
  );
};

// False relief. From here a white shape stands in the fog across the well, out of focus, at the frame edge.
export const RahatShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.3, 1.36]} origin="50% 58%" shake={2}>
    <Frame><WellScene t={t} woman={<FogWoman x={150} y={700} s={0.55} opacity={0.22} blur={7} />} /></Frame>
    <Fog t={t} opacity={0.4} y={1300} />
  </Camera>
);

// JS3: she lifts the lantern; the woman is right across the rim. Then black; then nobody, only wet footprints.
export const Js3Shot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const { js3 } = beats(tl);
  const k = t - js3;
  if (k >= 0.5 && k < 1.1) return <AbsoluteFill style={{ background: '#000' }} />;
  if (k < 0) {
    const lift = smooth(prog(t, js3 - 0.9, js3));
    return (
      <Camera progress={0} zoom={[1.36, 1.36]} origin="50% 58%" shake={2}>
        <Frame><WellScene t={t} lanternUp={lift * 0.5} lantern={0.3 + lift * 0.3} woman={<FogWoman x={150} y={700} s={0.55} opacity={0.22} blur={7} />} /></Frame>
        <Fog t={t} opacity={0.4} y={1300} />
      </Camera>
    );
  }
  if (k < 0.5) {
    return (
      <Camera progress={0} zoom={[1.7, 1.7]} origin="40% 52%" shake={36}>
        <Frame><WellScene t={t} lanternUp={1} lantern={1} diyaBroken diyaLit={0} woman={<FogWoman x={330} y={660} s={1.05} lit={1} />} /></Frame>
      </Camera>
    );
  }
  return (
    <Camera progress={prog(t, js3 + 1.1, end)} zoom={[1.3, 1.45]} origin="42% 60%" shake={4}>
      <Frame>
        <WellScene t={t} lanternUp={0.6} lantern={0.7} diyaBroken diyaLit={0} />
        <g opacity={0.55}><Footprints x0={120} y0={1180} x1={330} y1={1090} n={5} reveal={1} /></g>
      </Frame>
      <Fog t={t} opacity={0.35} y={1350} />
    </Camera>
  );
};

// The rim, close, in lantern light: last year's names, and a new one cutting itself in.
const Rim: React.FC<{ t: number; carve: number; finger?: number; blood?: number; streak?: number; egg?: number }> = ({ t, carve, finger = 0, blood = 0, streak = 0, egg = 0 }) => (
  <g>
    <Well t={t} tod="night" slab={0.45} freshName={1} old={egg} />
    <circle cx={620} cy={1380} r={330} fill="#E8A33D" opacity={0.1 + Math.sin(t * 11) * 0.01} />
    <g transform="translate(540 1396)">
      <defs><clipPath id="kiranReveal"><rect x={-240} y={-70} width={480 * carve} height={110} /></clipPath></defs>
      <ellipse cx={0} cy={-14} rx={220} ry={30} fill="#1d1612" opacity={0.6 * Math.min(1, carve * 3)} />
      <g clipPath="url(#kiranReveal)" filter="url(#freshScratch)">
        <text x={2} y={2} textAnchor="middle" fontFamily={FONT.memory} fontSize={46} fill="#8f98a8">किरण — 2027</text>
        <text x={0} y={0} textAnchor="middle" fontFamily={FONT.memory} fontSize={46} fill="#0a0808">किरण — 2027</text>
      </g>
      {/* water seeping out of the fresh cuts */}
      {carve > 0.2 && [-150, -60, 40, 130].map((x, i) => (
        <path key={x} d={`M ${x} 6 q ${2 + i} ${18 + i * 4} 0 ${(30 + i * 9) * Math.min(1, carve * 1.4 + streak)}`} stroke="#0b1016" strokeWidth={3} fill="none" opacity={0.8} />
      ))}
      {streak > 0 && <path d={`M 150 8 q 6 60 -2 ${220 * streak}`} stroke="#0b1016" strokeWidth={5} fill="none" opacity={0.9} />}
      {blood > 0 && <circle cx={196} cy={-6 + blood * 26} r={5 + blood * 3} fill="#7d0f12" opacity={1 - blood * 0.5} />}
    </g>
    {finger > 0 && (
      <g transform={`translate(${770 - finger * 34} ${1470 - finger * 70}) rotate(-32)`}>
        <rect x={-18} y={-10} width={36} height={170} rx={18} fill="#8a5a3c" />
        <rect x={-13} y={-8} width={26} height={24} rx={10} fill="#c9a58c" />
      </g>
    )}
  </g>
);

export const CliffShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const { scratch } = beats(tl);
  const naam = tl.seg('p6-naam');
  const carve = interpolate(t, [scratch, naam.end + 1.0], [0, 0.8], clamp);
  const eggAt = naam.end - 1.2;
  return (
    <Camera progress={prog(t, start, end)} zoom={[2.0, 2.5]} origin="50% 70%" shake={4}>
      <Frame><Rim t={t} carve={carve} egg={t > eggAt && t < eggAt + 0.2 ? 0.9 : 0} /></Frame>
    </Camera>
  );
};

export const KiranShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const { touch } = beats(tl);
  const k = t - touch;
  const finger = k < 0 ? smooth(prog(t, start, touch)) : interpolate(k, [0, 0.12], [1, 0.2], clamp);
  const carve = k < 0 ? interpolate(t, [start, touch], [0.8, 0.9], clamp) : 1;
  const streak = smooth(prog(t, tl.seg('p6-yaadein').end - 3.2, tl.seg('p6-yaadein').end));
  return (
    <Camera progress={prog(t, start, end)} zoom={[2.5, 2.9]} origin="50% 72%" shake={k > 0 && k < 0.3 ? 22 : 3}>
      <Frame><Rim t={t} carve={carve} finger={finger} blood={k > 0 ? Math.min(1, k / 1.6) : 0} streak={streak} /></Frame>
    </Camera>
  );
};

// End card over the rim, then frame 0 again for the loop.
export const CtaShot: React.FC<ShotProps> = ({ t, end }) => {
  if (t >= end - 0.75) return (
    <Camera progress={0} zoom={[1.0, 1.0]} origin="52% 62%" shake={3}>
      <Frame><WellScene t={t} /></Frame>
      <Fog t={t} opacity={0.3} y={1380} />
    </Camera>
  );
  return (
    <AbsoluteFill style={{ filter: 'brightness(0.18)' }}>
      <Camera progress={0} zoom={[2.9, 2.9]} origin="50% 72%" shake={2}>
        <Frame><Rim t={t} carve={1} streak={1} /></Frame>
      </Camera>
    </AbsoluteFill>
  );
};
