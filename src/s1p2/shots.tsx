// Part 2 shots. Picks up the exact moment Part 1 ended (Maa in the corner, door open).
import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { Camera, clamp, Fog, Glitch } from '../lib/effects';
import { Courtyard, Door } from '../lib/props';
import { EyesInDark, Face, Footprints, StandingWoman, TapeRecorder } from '../lib/props2';
import { Room } from '../lib/room';
import { Frame, prog, smooth, type ShotProps } from '../lib/shot-utils';
import type { Timeline } from '../lib/timeline';

export type { ShotProps };

// Times (s) when Maa's head hits the wall, shared by picture and sound.
export const knockTimes = (tl: Timeline) => {
  const a = tl.seg('p2-corner-1').end + 0.35, b = tl.seg('p2-corner-maa').start - 0.15;
  const out: number[] = [];
  for (let x = a; x < b; x += 1.15) out.push(x);
  return out;
};
// The tape stops right after Nani's last line. The crying behind her keeps going after it stops.
export const tapeStopAt = (tl: Timeline) => tl.seg('p2-cas-nani-4').end + 0.4;

// The three blows on the door before the second call.
export const bangTimes = (tl: Timeline) => {
  const c = tl.seg('p2-call2').start;
  return [c - 1.75, c - 1.2, c - 0.65];
};

export const HookShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.0, 1.12]} origin="50% 70%" shake={5}>
    <Frame><Door t={t} under={0} crack={0} moon={0.4} dark={0.3} /></Frame>
  </Camera>
);

// Recap: Part 1's door (diya alive), then the door swinging open on the empty courtyard.
export const RecapShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const openAt = tl.seg('p2-recap-2').start - 0.2;
  const open = smooth(prog(t, openAt, openAt + 0.6));
  return (
    <AbsoluteFill style={{ filter: 'saturate(0.55) contrast(1.1)' }}>
      <Camera progress={prog(t, start, end)} zoom={[1.05, 1.2]} origin="50% 60%" shake={6}>
        <Frame>
          <Door t={t} under={open > 0 ? 0 : 0.9} crack={open > 0 ? 0 : 0.45} open={open} moon={0.3}
            outside={<g transform="translate(270 560) scale(0.5)"><Courtyard t={t} diyaLit={0} smoke={1} /></g>} />
        </Frame>
      </Camera>
    </AbsoluteFill>
  );
};

export const RecapEyesShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Glitch intensity={t > end - 0.3 ? 1 : 0}>
    <AbsoluteFill style={{ filter: 'saturate(0.6)' }}>
      <Camera progress={prog(t, start, end)} zoom={[2.3, 2.7]} origin="50% 57.5%" shake={6}>
        <Frame><Courtyard t={t} diyaLit={0} smoke={0.5} eyes={1} red={1} smile={1} /></Frame>
      </Camera>
    </AbsoluteFill>
  </Glitch>
);

// Same night, same moment: Maa in the corner, head knocking the wall. He bolts the door.
export const CornerShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const knocks = knockTimes(tl);
  let lean = 0;
  for (const k of knocks) lean = Math.max(lean, interpolate(t, [k - 0.25, k, k + 0.35], [0, 1, 0], clamp));
  const shut = tl.word('p2-corner-3', 'कुंडी') + 0.3;
  return (
    <Camera progress={prog(t, start, end)} x={[60, 100]} zoom={[1.5, 1.75]} origin="30% 78%" shake={4}>
      <Room t={t} under={0} open={t < shut} occupant="empty" maa={1} maaLean={lean} />
    </Camera>
  );
};

// She lies down; then only her open eyes, staring at the ceiling... and at the end, at us.
export const CornerEyesShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const eyesAt = tl.word('p2-corner-4', 'आँखें') - 0.1;
  const look = interpolate(t, [tl.seg('p2-corner-trance').end, tl.seg('p2-corner-trance').end + 0.6], [0, 1], clamp);
  if (t < eyesAt) {
    return (
      <Camera progress={prog(t, start, eyesAt)} x={[-1150, -1300]} zoom={[1.05, 1.15]} shake={4}>
        <Room t={t} under={0} open={false} occupant="sleeping" maa={0} />
      </Camera>
    );
  }
  return (
    <Camera progress={prog(t, eyesAt, end)} zoom={[1.0, 1.25]} shake={3}>
      <Frame>
        <rect width={1080} height={1920} fill="#000" />
        <EyesInDark cx={540} cy={900} s={1.6} up={1 - look} look={0} />
      </Frame>
    </Camera>
  );
};

export const MorningMaaShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const mark = tl.word('p2-subah-2', 'निशान') - 0.4;
  const z = 1.0 + 0.05 * prog(t, start, mark) + 0.6 * smooth(prog(t, mark, mark + 1.2));
  return (
    <Camera progress={0} zoom={[z, z]} origin="54% 41%" shake={3}>
      <Frame>
        <defs>
          <linearGradient id="mBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#59606b" />
            <stop offset="100%" stopColor="#1d2026" />
          </linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#mBg)" />
        <Face cx={540} cy={900} s={1.7} t={t} morning eyes="open" look={-0.4} bruise={1} id="mmaa" />
      </Frame>
    </Camera>
  );
};

export const FootprintsShot: React.FC<ShotProps> = ({ t, start, end }) => {
  const p = prog(t, start, end);
  return (
    <Camera progress={p} zoom={[1.0, 1.15]} y={[-120, 120]} origin="50% 80%" shake={3}>
      <Frame>
        <Courtyard t={t} diyaLit={0} smoke={0} day />
        <Footprints x0={760} y0={1300} x1={470} y1={1880} n={10} reveal={0.25 + p * 1.2} />
        <rect y={1860} width={1080} height={60} fill="#1a120a" />
      </Frame>
      <Fog t={t} opacity={0.35} y={1350} color="170,178,190" />
    </Camera>
  );
};

export const TulsiShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.6, 2.1]} origin="16% 58%" shake={3}>
    <Frame><Courtyard t={t} diyaLit={0} smoke={0} day tulsiDead /></Frame>
  </Camera>
);

export const CassetteShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const play = tl.seg('p2-cas-nani-1').start - 0.9;
  const stop = tapeStopAt(tl);
  const cry = tl.seg('p2-cas-cry-a').start;
  const lamp = t > cry && t < stop ? 0.55 + 0.25 * Math.sin(t * 23) : 1;
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.35]} origin="62% 53%" shake={3}>
      <Frame><TapeRecorder t={t} playing={t > play && t < stop} lamp={lamp} /></Frame>
    </Camera>
  );
};

export const Night2Shot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.0, 1.1]} origin="50% 65%" shake={4}>
    <Frame><Door t={t} under={0} crack={0} moon={0.35} dark={0.35} /></Frame>
  </Camera>
);

// ⚡ Three blows on the door, dust falls from the lintel.
export const BangShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const bangs = bangTimes(tl);
  const last = bangs.filter((b) => b <= t).pop();
  const since = last === undefined ? 99 : t - last;
  const shake = since < 0.35 ? 1 - since / 0.35 : 0;
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.08, 1.16]} origin="50% 60%" shake={4 + shake * 30}>
      <Frame><Door t={t} under={0} crack={0} moon={0.35} dark={0.3} shake={shake} since={since} /></Frame>
    </Camera>
  );
};

// Maa walks past him to the door and reaches for the bolt. Continues through the double "mat kholna".
export const MaaDoorShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const walk = smooth(prog(t, start + 0.2, tl.seg('p2-maa-walk').end));
  const reach = smooth(prog(t, tl.seg('p2-call3').end - 0.2, tl.seg('p2-cliff-1').start + 0.6));
  const shout = tl.seg('p2-cliff-shout').start;
  const punch = interpolate(t, [shout, shout + 0.12, shout + 0.6], [0, 0.12, 0.06], clamp);
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0 + punch, 1.08 + punch]} origin="50% 60%" shake={t > shout && t < shout + 1.4 ? 16 : 4}>
      <Frame>
        <Door t={t} under={0} crack={0} moon={0.35} dark={0.3} />
        <StandingWoman x={1180 - 640 * walk} y={1700} s={1.02} arm={reach} />
      </Frame>
    </Camera>
  );
};

// "Tum dono me se... mera Aaru kaun hai?" then the giggle from outside.
export const CliffMaaShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const g = tl.seg('p2-giggle');
  const dark = interpolate(t, [g.start - 0.1, g.start + 0.4], [0, 0.45], clamp);
  return (
    <Glitch intensity={t > g.start && t < g.start + 0.25 ? 1 : t > end - 0.3 ? 1 : 0}>
      <Camera progress={prog(t, start, end)} zoom={[1.15, 1.45]} origin="50% 44%" shake={6}>
        <Frame>
          <rect width={1080} height={1920} fill="#07090d" />
          <Face cx={540} cy={900} s={1.8} t={t} eyes="wide" tears={1} id="cmaa" />
          <rect width={1080} height={1920} fill="#000" opacity={dark} />
        </Frame>
      </Camera>
    </Glitch>
  );
};
