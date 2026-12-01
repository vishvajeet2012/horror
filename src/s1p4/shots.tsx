// Part 4 shots. Opens where Part 3 ended: dusk at the well, the freshly scratched name.
import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { noise2D } from '@remotion/noise';
import { Camera, clamp, FilmDamage, Glitch } from '../lib/effects';
import { Courtyard, Diya, Door, OldWomanSilhouette, Village } from '../lib/props';
import { Face, StandingWoman, TapeRecorder } from '../lib/props2';
import { Well, WellDown } from '../lib/props3';
import { Cradle } from '../lib/props4';
import { Frame, prog, smooth, type ShotProps } from '../lib/shot-utils';
import { Phone } from '../s1p1/shots';

export type { ShotProps };

const DuskBg: React.FC = () => (
  <>
    <defs>
      <linearGradient id="p4dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2a1730" /><stop offset="100%" stopColor="#0b0608" /></linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#p4dusk)" />
  </>
);

export const HookShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[2.2, 2.6]} origin="50% 65%" shake={4}>
    <Frame><Well t={t} tod="dusk" freshName={1} /></Frame>
  </Camera>
);

export const RecapShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <AbsoluteFill style={{ filter: 'saturate(0.6)' }}>
    <Camera progress={prog(t, start, end)} zoom={[1.2, 1.4]} origin="50% 44%" shake={5}>
      <Frame><DuskBg /><Face cx={540} cy={900} s={1.8} t={t} eyes="wide" id="r4maa" /></Frame>
    </Camera>
  </AbsoluteFill>
);

export const RecapWellShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <AbsoluteFill style={{ filter: 'saturate(0.6)' }}>
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.5]} shake={4}>
      <Frame><WellDown t={t} ripple={(t - start) * 0.5} /></Frame>
    </Camera>
  </AbsoluteFill>
);

// Maa drags him away from the well: the camera is yanked back.
export const PalShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const yank = smooth(prog(t, tl.word('p4-pal-1', 'कलाई'), tl.word('p4-pal-1', 'कलाई') + 0.9));
  return (
    <Camera progress={0} zoom={[2.0 - 1.0 * yank, 2.0 - 1.0 * yank]} origin="50% 65%" y={[0, 0]} shake={4 + yank * 16}>
      <Frame><Well t={t} tod="dusk" freshName={1} /></Frame>
    </Camera>
  );
};

export const PalMaaShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.3, 1.45]} origin="50% 44%" shake={7}>
    <Frame><DuskBg /><Face cx={540} cy={900} s={1.8} t={t} eyes="wide" look={-0.6} id="pmaa4" /></Frame>
  </Camera>
);

export const PalHumShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.0, 1.7]} shake={3}>
    <Frame><WellDown t={t} ripple={(t - start) * 0.35} /></Frame>
  </Camera>
);

// Running home down the lane, the humming right behind them.
export const LaneShot: React.FC<ShotProps> = ({ t, start, end }) => {
  const bob = Math.abs(Math.sin(t * 9)) * 18;
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.15, 1.35]} y={[bob, bob]} origin="50% 70%" shake={14}>
      <Frame><Village t={t} powerOff={9999} windowsOff={[9999, 9999, 9999, 9999]} /></Frame>
    </Camera>
  );
};

// Flashback: the chhathi night.
export const SachShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <AbsoluteFill style={{ filter: 'sepia(0.85) contrast(1.15) brightness(0.95)' }}>
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.25]} origin="70% 45%" shake={3}>
      <Frame><Cradle t={t} /></Frame>
    </Camera>
    <FilmDamage />
  </AbsoluteFill>
);

export const SachFaceShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.15, 1.35]} origin="50% 46%" shake={3}>
    <Frame>
      <defs>
        <radialGradient id="sachLamp" cx="50%" cy="95%" r="80%"><stop offset="0%" stopColor="#7a4518" /><stop offset="100%" stopColor="#0a0604" /></radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#sachLamp)" />
      <Face cx={540} cy={900} s={1.8} t={t} morning eyes="open" look={-0.3} tears={1} id="smaa" />
    </Frame>
  </Camera>
);

// The re-wound tape. During the "Nani" voice the lamp sinks and the room goes faintly red. Nothing obvious.
export const TapeShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const f = tl.seg('p4-fake');
  const play = f.start - 1.0, stop = f.end + 0.5;
  const wrong = interpolate(t, [f.start, f.start + 1.5, f.end, f.end + 0.6], [0, 1, 1, 0], clamp);
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.45]} origin="62% 53%" shake={3}>
      <Frame>
        <TapeRecorder t={t} playing={t > play && t < stop} lamp={1 - wrong * 0.45} />
        <rect width={1080} height={1920} fill="#5a0000" opacity={wrong * 0.18} />
      </Frame>
    </Camera>
  );
};

// Maa lighting the diya and humming. Her shadow on the wall sways the other way.
export const LoriShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const sway = Math.sin(t * 1.8) * 3;
  const late = interpolate(t, [tl.seg('p4-lori-maa-2').start, tl.seg('p4-lori-maa-2').end], [0, 1], clamp);
  const fl = 0.9 + noise2D('lf', t * 4, 0) * 0.1;
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.15]} origin="45% 70%" shake={3}>
      <Frame>
        <defs>
          <radialGradient id="loriWall" cx="62%" cy="78%" r="65%">
            <stop offset="0%" stopColor="#7c4a1c" stopOpacity={fl} />
            <stop offset="100%" stopColor="#0d0805" />
          </radialGradient>
          <linearGradient id="maaLit" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#050302" /><stop offset="80%" stopColor="#070403" /><stop offset="100%" stopColor="#6b3f14" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1520} fill="url(#loriWall)" />
        <rect y={1520} width={1080} height={400} fill="#0d0805" />
        <g opacity={0.55} transform={`rotate(${-sway * (1 + late * 2)} 300 1520)`}>
          <OldWomanSilhouette x={300} y={1520} s={2.2} fill="#0a0603" />
        </g>
        <g transform={`rotate(${sway} 450 1580)`}>
          <OldWomanSilhouette x={450} y={1580} s={1.0} fill="url(#maaLit)" />
        </g>
        <Diya x={640} y={1600} s={2.0} lit={1} t={t} id="ldiya" />
      </Frame>
    </Camera>
  );
};

// 2:59. His eyes close.
export const Night3Shot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const sleep = tl.word('p4-raat-1', 'आँख');
  const close = smooth(prog(t, sleep, sleep + 1.4));
  return (
    <AbsoluteFill>
      <Camera progress={prog(t, start, end)} zoom={[1.0, 1.1]} shake={3}>
        <Frame><Phone screen={interpolate(t, [start, start + 0.3], [0, 1], clamp)} time="2:59" /></Frame>
      </Camera>
      <AbsoluteFill style={{ background: '#000', clipPath: `inset(0 0 ${100 - close * 50}% 0)` }} />
      <AbsoluteFill style={{ background: '#000', clipPath: `inset(${100 - close * 50}% 0 0 0)` }} />
    </AbsoluteFill>
  );
};

// Black. Cold drops falling past the camera. He looks up.
export const WakeShot: React.FC<ShotProps> = ({ t, tl }) => {
  const up = smooth(prog(t, tl.seg('p4-raat-3').start, tl.seg('p4-raat-3').end + 0.8));
  return (
    <Frame>
      <rect width={1080} height={1920} fill="#010102" />
      {[0, 1, 2, 3, 4].map((i) => {
        const y = ((t * 900 + i * 410) % 2100) - 100;
        return <ellipse key={i} cx={420 + i * 70 + (i % 2) * 40} cy={y} rx={5} ry={14} fill="#9fb0cc" opacity={0.55} />;
      })}
      <rect width={1080} height={1920} fill="#0a0d14" opacity={up * 0.6} />
    </Frame>
  );
};

// ⚡ Maa bent over him: soaked hair, white eyes.
export const JumpShot: React.FC<ShotProps> = ({ t, start }) => {
  const k = t - start;
  const on = k > 0.08;
  return (
    <Glitch intensity={k > 0.08 && k < 0.4 ? 1 : 0}>
      <Camera progress={0} zoom={[1.9 - Math.min(0.3, k * 0.4), 1.9 - Math.min(0.3, k * 0.4)]} origin="50% 47%" shake={on ? 26 : 0}>
        <Frame>
          <rect width={1080} height={1920} fill="#020304" />
          {on && <Face cx={540} cy={900} s={1.9} t={t} eyes="white" wet={1} id="jmaa" />}
        </Frame>
      </Camera>
    </Glitch>
  );
};

// She backs away into the moonlit doorway, the bolt hanging open.
export const BackwardsShot: React.FC<ShotProps> = ({ t, start, end }) => {
  const p = smooth(prog(t, start + 0.3, end - 0.6));
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.12]} origin="50% 60%" shake={5}>
      <Frame>
        <Door t={t} under={0} crack={0} open={1} moon={0.45} dark={0.15}
          outside={<g transform="translate(270 560) scale(0.5)"><Courtyard t={t} diyaLit={0} smoke={0} /></g>} />
        <StandingWoman x={540} y={1760 - 160 * p} s={1.05 - 0.5 * p} rim="#4a5d82" />
      </Frame>
    </Camera>
  );
};

export const CliffShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.0, 1.8]} shake={4}>
    <Frame><WellDown t={t} ripple={(t - start) * 0.6} /></Frame>
  </Camera>
);

// 3:02... 3:03.
export const CliffClockShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.05, 1.25]} shake={4}>
    <Frame><Phone screen={1} time={t < end - 0.7 ? '3:02' : '3:03'} /></Frame>
  </Camera>
);
