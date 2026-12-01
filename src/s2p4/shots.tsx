// Story 2 Part 4 "कारख़ाना" shots. Opens right after Part 3's mirror: his face is painted for real.
// Every event is pinned to a word in the voiceover (via the timeline).
import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { noise2D } from '@remotion/noise';
import { Camera, clamp, Glitch } from '../lib/effects';
import { ManFace } from '../lib/kp-people';
import { Kathputli, MuniaFace } from '../lib/kp-puppets';
import { SunnyCall } from '../lib/kp-part2';
import { AnkleClose, Mirror } from '../lib/kp-part3';
import {
  ChiselClose, Parents, Register, SpiralStairs, StairsBehind, SutradharShadow, TableAbhay, Tourist, Trapdoor, VideoPage, WristField, Workshop,
} from '../lib/kp-part4';
import { Frame, prog, smooth, type ShotProps } from '../lib/shot-utils';
import type { Timeline } from '../lib/timeline';

export type { ShotProps };

export const keyTimes = (tl: Timeline) => {
  const s = tl.seg, w = tl.word;
  return {
    title: s('s2p4-hook').end + 0.3,
    recap: s('s2p4-recap').start - 0.5,
    rub: s('s2p4-rub').start - 0.4,
    tug: w('s2p4-rub', 'तभी मुनिया') - 0.15,
    munia: s('s2p4-munia').start - 0.2,
    call: s('s2p4-call').start - 0.3,
    trap: s('s2p4-trap').start - 0.3,
    hatch: w('s2p4-trap', 'एक चोर-दरवाज़ा'),
    spiral: w('s2p4-trap', 'नीचे घूमती') - 0.2,
    breath: s('s2p4-breath').start - 0.3,
    behind: s('s2p4-sunny-1').start - 0.2,
    turned: s('s2p4-sunny-1').end + 0.2,
    hall: s('s2p4-lamps').start - 0.6,
    lampsOn: [s('s2p4-lamps').start, w('s2p4-lamps', 'एक छेनी')] as [number, number],
    chisel: w('s2p4-lamps', 'एक छेनी') - 0.15,
    people: w('s2p4-lamps', 'छत से') - 0.15,
    tourist: s('s2p4-tourist').start - 0.3,
    jaw: s('s2p4-tourist').end + 0.5,
    maa: s('s2p4-maa').start - 0.4,
    table: s('s2p4-table').start - 0.3,
    register: w('s2p4-table', 'पुराना रजिस्टर') - 0.1,
    lastLine: w('s2p4-table', 'और आख़िरी'),
    sunny: s('s2p4-sunny-2').start - 0.3,
    wrist: w('s2p4-sunny-3', 'मेरी कलाई'),
    upload: s('s2p4-upload').start - 0.2,
    views: s('s2p4-views').start - 0.2,
    wrists: w('s2p4-views', 'कलाइयाँ') - 0.1,
    sjump: s('s2p4-sunny-boli').start,
    sjumpIn: s('s2p4-sunny-boli').start - 0.9,
    callEnd: s('s2p4-sunny-boli').end + 0.6,
    shadow: s('s2p4-shadow').start - 1.3,
    threads: w('s2p4-shadow', 'लाखों धागे'),
    sutradhar: s('s2p4-sutradhar').start - 0.2,
    ankle4: s('s2p4-sutradhar').end + 0.5,
    cut: s('s2p4-sutradhar').end + 2.1,
    cta: s('s2p4-sutradhar').end + 2.6,
  };
};
export type KeyTimes = ReturnType<typeof keyTimes>;

const flashAt = (t: number, times: number[], len = 0.3) => times.reduce((a, s) => Math.max(a, interpolate(t, [s, s + 0.03, s + len], [0, 1, 0], clamp)), 0);

export const HookShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.0, 1.25]} origin="50% 45%" shake={3}>
    <Frame><Workshop t={t} lamps={0.25} /></Frame>
  </Camera>
);

// Part 3's last moment: the reflection lunging out of the cracked mirror.
export const RecapShot: React.FC<ShotProps> = ({ t, start }) => {
  const lunge = smooth(Math.min(1, (t - start) / 0.4));
  return (
    <AbsoluteFill style={{ filter: 'saturate(0.6)' }}>
      <Glitch intensity={t - start < 0.3 ? 1 : 0.2}>
        <Camera progress={0} zoom={[1.1, 1.1]} shake={10}>
          <Frame>
            <Mirror t={t} crack={1}>
              <rect width={1080} height={1920} fill="#0c0a10" />
              <ManFace cx={540} cy={860 + lunge * 80} s={1.55 + lunge * 1.6} t={t} id="p4refl" paint={1} tilt={12} />
            </Mirror>
          </Frame>
        </Camera>
      </Glitch>
    </AbsoluteFill>
  );
};

// He rubs his face; the paint is under the skin. A hand drags across his cheek and nothing comes off.
export const RubShot: React.FC<ShotProps> = ({ t, start, end }) => {
  const a = t - start, hx = 540 + Math.sin(a * 5) * 140, hy = 980 + Math.cos(a * 5) * 30;
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.15, 1.3]} origin="50% 48%" shake={8}>
      <Frame>
        <rect width={1080} height={1920} fill="#0c0a10" />
        <ManFace cx={540} cy={900} s={1.7} t={t} id="rub" paint={1} eyes="wide" />
        <g transform={`translate(${hx + 120} ${hy + 120}) rotate(-30)`}>
          <path d="M -80 400 L -60 60 C -60 -20 60 -20 70 60 L 90 400 Z" fill="#b07a5a" />
          {[-44, -14, 16, 44].map((dx, i) => <path key={i} d={`M ${dx} 20 L ${dx * 1.1} ${-120 + Math.abs(dx) * 0.6}`} stroke="#b07a5a" strokeWidth={30 - i * 2} strokeLinecap="round" />)}
        </g>
      </Frame>
    </Camera>
  );
};

// Something tugs at his kurta: a small wooden hand, a green lehenga below.
export const TugShot: React.FC<ShotProps> = ({ t, start, end }) => {
  const tug = flashAt(t, [start + 0.3, start + 0.9, start + 1.5], 0.3);
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.1]} shake={3 + tug * 10}>
      <Frame>
        <rect width={1080} height={1920} fill="#0a0c16" />
        <path d={`M -40 0 L 1120 0 L 1120 ${720 + tug * 40} C 800 ${760 + tug * 80} 300 ${700 + tug * 60} -40 ${740} Z`} fill="#d8d4ca" />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${120 + i * 200} 0 Q ${140 + i * 200} 400 ${110 + i * 200} ${720 + tug * 30}`} stroke="#a8a49a" strokeWidth={6} fill="none" />)}
        <Kathputli x={560} y={1140} s={1.5} kind="f" c1="#1f7a3a" c2="#2d6a2c" c3="#3f8f45" scratched stringTop={-900} headTilt={-15} />
        <path d={`M 620 1350 C 660 1100 640 900 620 ${760 + tug * 50}`} stroke="#2d6a2c" strokeWidth={28} fill="none" strokeLinecap="round" />
        <ellipse cx={620} cy={750 + tug * 50} rx={22} ry={28} fill="#e9c98e" />
        <rect width={1080} height={1920} fill="#0a1a40" opacity={0.3} />
      </Frame>
    </Camera>
  );
};

export const MuniaShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.2, 1.4]} origin="50% 46%" shake={3}>
    <Frame>
      <rect width={1080} height={1920} fill="#04050a" />
      <MuniaFace t={t} tears={0.4} tug={0.15 * Math.abs(Math.sin((t - start) * 3))} />
      <rect width={1080} height={1920} fill="#0a1a40" opacity={0.35} />
    </Frame>
  </Camera>
);

export const CallShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.0, 1.05]} shake={3}>
    <Frame><SunnyCall t={t} talk={0} elapsed={t - start} /></Frame>
  </Camera>
);

export const TrapShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.35]} origin="50% 62%" shake={3}>
      <Frame><Trapdoor t={t} open={smooth(prog(t, k.hatch, k.hatch + 1.2))} /></Frame>
    </Camera>
  );
};

export const SpiralShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={0} zoom={[1.05, 1.05]} shake={4}>
    <Frame><SpiralStairs t={t} descend={prog(t, start, end + 5)} /></Frame>
  </Camera>
);

// On his own front camera: him, scared, and behind him on the stairs, someone tall coming down.
// Then he turns: nobody.
export const BehindShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  if (t >= k.turned) {
    return (
      <Glitch intensity={t < k.turned + 0.2 ? 0.8 : 0}>
        <Camera progress={prog(t, k.turned, end)} zoom={[1.15, 1.25]} shake={8}>
          <Frame><StairsBehind t={t} figure={0} frame={0} /></Frame>
        </Camera>
      </Glitch>
    );
  }
  const fig = smooth(prog(t, tl.word('s2p4-sunny-1', 'तेरे पीछे') - 0.2, tl.word('s2p4-sunny-1', 'तेरे पीछे') + 0.8));
  return (
    <Camera progress={prog(t, start, k.turned)} zoom={[1.0, 1.15]} origin="50% 30%" shake={5}>
      <Frame>
        <StairsBehind t={t} figure={fig} frame={0} />
        <ManFace cx={540} cy={1560} s={1.3} t={t} id="selfie" pal="phone" paint={1} eyes="wide" />
        <rect x={40} y={40} width={1000} height={1840} rx={50} fill="none" stroke="#ffffff" strokeWidth={4} opacity={0.3} />
      </Frame>
    </Camera>
  );
};

export const HallShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.15]} origin="50% 50%" shake={2}>
      <Frame><Workshop t={t} lamps={prog(t, k.lampsOn[0], k.lampsOn[1])} people={0.6} /></Frame>
    </Camera>
  );
};

export const ChiselShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.0, 1.3]} origin="75% 52%" shake={2}>
    <Frame><ChiselClose t={t} /></Frame>
  </Camera>
);

export const PeopleShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.3, 2.0]} origin="50% 28%" shake={2}>
    <Frame><Workshop t={t} lamps={1} /></Frame>
  </Camera>
);

// The tourist; ⚡ her jaw drops open with a "खट".
export const TouristShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  const jaw = smooth(Math.min(1, Math.max(0, (t - k.jaw) / 0.08)));
  const a = t - k.jaw;
  const z = t < k.jaw ? 1.0 + prog(t, start, k.jaw) * 0.3 : 1.45 - smooth(Math.min(1, a / 0.2)) * 0.1;
  return (
    <Glitch intensity={a > 0 && a < 0.3 ? 1 : 0}>
      <Camera progress={0} zoom={[z, z]} origin="50% 44%" shake={a > 0 ? Math.max(4, 36 - a * 40) : 2}>
        <Frame><Tourist t={t} jaw={jaw} /></Frame>
      </Camera>
    </Glitch>
  );
};

export const ParentsShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.0, 1.15]} origin="50% 70%" shake={2}>
    <Frame><Parents t={t} /></Frame>
  </Camera>
);

export const TableShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.0, 1.5]} origin="28% 60%" shake={2}>
    <Frame><TableAbhay t={t} /></Frame>
  </Camera>
);

export const RegisterShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  const reveal = smooth(prog(t, k.lastLine, tl.seg('s2p4-register').end));
  return (
    <Camera progress={0} zoom={[1 + reveal * 0.25, 1 + reveal * 0.25]} origin="45% 62%" shake={2}>
      <Frame><Register t={t} reveal={reveal} /></Frame>
    </Camera>
  );
};

export const SunnyShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  const talk = ['s2p4-sunny-2', 's2p4-sunny-3'].some((id) => t > tl.seg(id).start && t < tl.seg(id).end) ? 1 : 0;
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.08]} shake={3}>
      <Frame><SunnyCall t={t} talk={talk} elapsed={312 + (t - start)} wrist={smooth(prog(t, k.wrist, k.wrist + 0.6))} /></Frame>
    </Camera>
  );
};

// The upload: the view counter running away; then twenty lakh wrists.
export const UploadShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  const v = Math.pow(prog(t, start + 1.2, k.views + 1.2), 2.2) * 2000000;
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.1]} origin="50% 45%" shake={2}>
      <Frame><VideoPage t={t} views={v} comments={prog(t, start + 2, k.views + 0.5)} /></Frame>
    </Camera>
  );
};

export const WristsShot: React.FC<ShotProps> = ({ t, start, end }) => {
  const z = 2.6 - smooth(prog(t, start, end)) * 1.6;
  return (
    <Camera progress={0} zoom={[z, z]} shake={2}>
      <Frame><WristField t={t} /></Frame>
    </Camera>
  );
};

// ⚡ Sunny's face going wooden on the call, "पधारो सा…", then the call drops.
export const SunnyJumpShot: React.FC<ShotProps> = ({ t, tl, start }) => {
  const k = keyTimes(tl);
  if (t >= k.callEnd) return <Frame><SunnyCall t={t} talk={0} elapsed={347} ended /></Frame>;
  const paint = t < k.sjump ? smooth(prog(t, start, k.sjump)) * 0.5 : 1;
  const z = t >= k.sjump ? 1.5 - smooth(Math.min(1, (t - k.sjump) / 0.15)) * 0.2 : 1.0;
  return (
    <Glitch intensity={t >= k.sjump && t < k.sjump + 0.3 ? 1 : 0.15 + Math.abs(noise2D('sj', t * 6, 0)) * 0.3}>
      <Camera progress={0} zoom={[z, z]} origin="48% 50%" shake={t >= k.sjump ? 18 : 6}>
        <Frame><SunnyCall t={t} talk={t >= k.sjump ? 1 : 0} elapsed={340 + (t - start)} paint={paint} /></Frame>
      </Camera>
    </Glitch>
  );
};

// Silence, and the long shadow rising out of the corner, threads going up from its crossbar.
export const ShadowShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.1]} origin="50% 50%" shake={2}>
      <Frame><SutradharShadow t={t} rise={smooth(prog(t, start + 1.8, k.threads))} threads={smooth(prog(t, k.threads - 0.4, k.threads + 1))} /></Frame>
    </Camera>
  );
};

export const SutradharShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.7, 2.1]} origin="50% 53%" shake={3}>
    <Frame><SutradharShadow t={t} rise={1} threads={1} /></Frame>
  </Camera>
);

// The fourth ghunghroo, by itself; then black.
export const Ankle4Shot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.2, 1.45]} origin="50% 66%" shake={3}>
    <Frame><AnkleClose t={t} count={3 + smooth(prog(t, start + 0.3, start + 0.8))} night thread="#141010" jingle={t > start + 0.3 ? 1 : 0} /></Frame>
  </Camera>
);

export const CtaShot: React.FC<ShotProps> = ({ t, start }) => (
  <AbsoluteFill style={{ background: '#000' }}>
    <AbsoluteFill style={{ opacity: interpolate(t, [start, start + 1.2], [0, 0.35], clamp) }}>
      <Frame><WristField t={t} /></Frame>
    </AbsoluteFill>
  </AbsoluteFill>
);
