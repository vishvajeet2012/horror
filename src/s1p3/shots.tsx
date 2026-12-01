// Part 3 shots. Opens on Part 2's last moment: Maa at the door, hand on the bolt.
import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { Camera, clamp, Fog, Glitch } from '../lib/effects';
import { Door } from '../lib/props';
import { Face, StandingWoman, TapeRecorder } from '../lib/props2';
import { CrowsClose, Well, WellDown } from '../lib/props3';
import { Frame, prog, smooth, type ShotProps } from '../lib/shot-utils';
import type { Timeline } from '../lib/timeline';

export type { ShotProps };

export const scratchAt = (tl: Timeline) => tl.seg('p3-pal-3').end + 0.35;
// The tape starts to drag ~1.7s before the chewed line ends (see voice-fx cassette-chew).
export const chewAt = (tl: Timeline) => tl.seg('p3-nani-3').end - 1.7;

export const HookShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.06, 1.12]} origin="50% 60%" shake={14}>
    <Frame>
      <Door t={t} under={0} crack={0} moon={0.35} dark={0.3} />
      <StandingWoman x={540} y={1700} s={1.02} arm={1} />
    </Frame>
  </Camera>
);

// Recap: Maa's terrified question, then the giggle from outside.
export const RecapShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const g = tl.seg('p3-recap-giggle');
  const dark = interpolate(t, [g.start - 0.1, g.start + 0.4], [0, 0.45], clamp);
  return (
    <Glitch intensity={t > g.start && t < g.start + 0.25 ? 1 : 0}>
      <AbsoluteFill style={{ filter: 'saturate(0.6)' }}>
        <Camera progress={prog(t, start, end)} zoom={[1.2, 1.45]} origin="50% 44%" shake={6}>
          <Frame>
            <rect width={1080} height={1920} fill="#07090d" />
            <Face cx={540} cy={900} s={1.8} t={t} eyes="wide" tears={1} id="r3maa" />
            <rect width={1080} height={1920} fill="#000" opacity={dark} />
          </Frame>
        </Camera>
      </AbsoluteFill>
    </Glitch>
  );
};

// Same moment: her hand still on the bolt; he puts it on his forehead.
export const PalShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const lower = smooth(prog(t, tl.seg('p3-pal-2').start + 0.4, tl.seg('p3-pal-2').start + 1.6));
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.08, 1.3]} origin="50% 58%" shake={4}>
      <Frame>
        <Door t={t} under={0} crack={0} moon={0.35} dark={0.3} />
        <StandingWoman x={540} y={1700} s={1.02} arm={1 - lower * 0.75} reachX={-10 + lower * 120} reachY={-575 + lower * 160} />
      </Frame>
    </Camera>
  );
};

export const PalFaceShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const cold = interpolate(t, [tl.seg('p3-pal-3').start, tl.seg('p3-pal-3').end], [0, 0.35], clamp);
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.15, 1.35]} origin="50% 46%" shake={3}>
      <Frame>
        <rect width={1080} height={1920} fill="#07090d" />
        <Face cx={540} cy={900} s={1.8} t={t} eyes="open" tears={1} look={0.2} id="pmaa" />
        <rect width={1080} height={1920} fill="#5c7cc4" opacity={cold} style={{ mixBlendMode: 'color' }} />
      </Frame>
    </Camera>
  );
};

// ⚡ Nails down the door, the laughing chorus, then wet footsteps walking away under the door.
export const ScratchShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const s = scratchAt(tl);
  const scratching = t > s && t < s + 2.4;
  const shake = scratching ? 0.35 + 0.25 * Math.sin(t * 40) : 0;
  const walk = prog(t, tl.seg('p3-pal-5').start + 0.3, tl.seg('p3-pal-5').end + 1.2);
  const laugh = tl.seg('p3-laugh-a');
  return (
    <Glitch intensity={t > laugh.start && t < laugh.start + 0.3 ? 0.8 : 0}>
      <Camera progress={prog(t, start, end)} zoom={[1.0, 1.18]} origin="50% 80%" shake={scratching ? 18 : 5}>
        <Frame>
          <Door t={t} under={0.95} crack={0} moon={0.3} dark={0.2} underColor="#a9bde6" shake={shake} since={scratching ? (t - s) % 0.6 : 99} feet={walk} />
        </Frame>
      </Camera>
    </Glitch>
  );
};

// The well by day; on "वहाँ तीन मरे हुए कौवे…" a cut to the dead crows close, then back to the well for the threads.
export const WellShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const a = tl.word('p3-well-1', 'वहाँ') - 0.1, b = tl.seg('p3-well-1').end + 0.15;
  if (t >= a && t < b) {
    return (
      <Camera progress={prog(t, a, b)} zoom={[1.0, 1.1]} origin="50% 62%" shake={3}>
        <Frame><CrowsClose t={t} /></Frame>
        <Fog t={t} opacity={0.25} y={700} color="170,178,190" />
      </Camera>
    );
  }
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.15]} origin="50% 70%" shake={3}>
      <Frame><Well t={t} tod="day" crows /></Frame>
      <Fog t={t} opacity={0.3} y={1300} color="170,178,190" />
    </Camera>
  );
};

export const WellNameShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[2.0, 2.4]} origin="50% 61.5%" shake={3}>
    <Frame><Well t={t} tod="day" crows /></Frame>
  </Camera>
);

// He slides the slab and looks down. Silence. ⚡ A whisper in his ear, a hand in the water.
export const WellDownShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const look = tl.seg('p3-well-4').end - 0.3;
  const w = tl.seg('p3-well-whisper').start;
  if (t < look) {
    const slab = smooth(prog(t, start + 0.6, look - 0.2));
    return (
      <Camera progress={prog(t, start, look)} zoom={[1.3, 1.6]} origin="50% 60%" shake={4}>
        <Frame><Well t={t} tod="day" slab={slab} crows /></Frame>
      </Camera>
    );
  }
  const hand = t > w && t < w + 0.14 ? 1 : 0;
  return (
    <Glitch intensity={t > w && t < w + 0.3 ? 1 : 0}>
      <Camera progress={prog(t, look, end)} zoom={[1.0, 1.5]} origin="50% 50%" shake={t > w && t < w + 1 ? 22 : 3}>
        <Frame><WellDown t={t} hand={hand} ripple={t > w ? (t - w) * 0.8 : 0} /></Frame>
      </Camera>
    </Glitch>
  );
};

export const CassetteShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const play = tl.seg('p3-nani-1').start - 0.9;
  const chew = chewAt(tl);
  const chewed = prog(t, chew, chew + 2.0);
  const jitter = t > chew && t < chew + 1.7 ? Math.sin(t * 60) * 4 : 0;
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.35]} origin="62% 53%" shake={3 + Math.abs(jitter)}>
      <Frame><TapeRecorder t={t} playing={t > play && t < chew + 1.0} chewed={chewed} lamp={t > chew && t < chew + 1.7 ? 0.6 + 0.3 * Math.sin(t * 31) : 1} /></Frame>
    </Camera>
  );
};

// Callback to Part 1: the light under the door dying on the 13th night.
export const DiyaMemoryShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const out = tl.word('p3-cas-3', 'बुझी');
  const under = interpolate(t, [out, out + 0.6], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ filter: 'saturate(0.35) contrast(1.1)' }}>
      <Camera progress={prog(t, start, end)} zoom={[1.0, 1.12]} origin="50% 75%" shake={4}>
        <Frame><Door t={t} under={under} crack={under * 0.6} moon={0.15} /></Frame>
      </Camera>
    </AbsoluteFill>
  );
};

export const DuskShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const reveal = smooth(prog(t, tl.word('p3-cliff-1', 'एक') - 0.2, tl.word('p3-cliff-1', 'एक') + 0.8));
  const z = 1.0 + 0.2 * prog(t, start, end) + 1.0 * smooth(prog(t, tl.word('p3-cliff-1', 'कमला') - 0.3, tl.word('p3-cliff-1', 'कमला') + 1.2));
  return (
    <Camera progress={0} zoom={[z, z]} origin="50% 63%" shake={4}>
      <Frame><Well t={t} tod="dusk" freshName={reveal} /></Frame>
    </Camera>
  );
};

// "Aaru... ye tera asli naam hai." Then crying rises out of the well and stops dead.
export const DuskMaaShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const cry = tl.seg('p3-cry-a').start - 0.1;
  if (t < cry) {
    return (
      <Camera progress={prog(t, start, cry)} zoom={[1.2, 1.4]} origin="50% 44%" shake={5}>
        <Frame>
          <defs>
            <linearGradient id="duskBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2a1730" /><stop offset="100%" stopColor="#0b0608" /></linearGradient>
          </defs>
          <rect width={1080} height={1920} fill="url(#duskBg)" />
          <Face cx={540} cy={900} s={1.8} t={t} eyes="wide" id="dmaa" />
        </Frame>
      </Camera>
    );
  }
  return (
    <Camera progress={prog(t, cry, end)} zoom={[1.0, 1.6]} origin="50% 50%" shake={4}>
      <Frame><WellDown t={t} ripple={(t - cry) * 0.5} /></Frame>
    </Camera>
  );
};
