// Story 2 Part 1 shots. Every event is pinned to a word in the voiceover (via the timeline), so a
// re-recorded line moves its visuals and sounds with it.
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { noise2D } from '@remotion/noise';
import { Camera, clamp, Glitch } from '../lib/effects';
import { FootageUI } from '../lib/footage';
import { KesarFace, KesarHand, Wrist } from '../lib/kp-people';
import { Kathputli, MuniaFace, PuppetRoom } from '../lib/kp-puppets';
import {
  AbhayRoomNV, BedTop, Ceiling, Courtyard, DoorEdge, HaveliFacade, JaipurLane, Laptop, OldCamCorner, ROOM_HAND, ROOM_WRIST,
  StairsBack, TenantClip, UpstairsDoor, VIDEO, VIDEO_ZOOM,
} from '../lib/kp-places';
import { Frame, prog, smooth, type ShotProps } from '../lib/shot-utils';
import type { Timeline } from '../lib/timeline';
import { Phone } from '../s1p1/shots';

export type { ShotProps };

export const keyTimes = (tl: Timeline) => {
  const s = tl.seg, w = tl.word;
  const c1 = s('s2p1-cliff-1');
  return {
    who: s('s2p1-cold-2').start,
    coldCut: s('s2p1-cold-2').end + 0.25,
    title: s('s2p1-cold-2').end + 0.85,
    lane: s('s2p1-intro-1').start - 0.6,
    haveli: w('s2p1-intro-2', 'भाटों') - 0.2,
    doorOpen: s('s2p1-intro-3').start + 0.3,
    kade: w('s2p1-intro-3', 'चाँदी') - 0.15,
    eyes: w('s2p1-intro-3', 'आँखें') - 0.15,
    kesar: s('s2p1-kesar-1').start - 0.3,
    rule1: s('s2p1-rule-1').start - 0.35,
    rule2: s('s2p1-rule-2').start - 0.25,
    rule3: s('s2p1-rule-3').start - 0.25,
    oldcam: s('s2p1-cam-1').start - 0.6,
    camScreen: w('s2p1-cam-1', 'आख़िरी') - 0.1,
    clip: w('s2p1-cam-1', 'फुसफुसाहट') - 0.1,
    clipEnd: s('s2p1-cam-2').end + 0.3,
    phone: s('s2p1-up-1').start - 0.5,
    ceiling: w('s2p1-up-1', 'ऊपर') - 0.25,
    dance: w('s2p1-up-1', 'ऊपर') - 0.6,
    stairs: s('s2p1-up-2').start - 1.9,
    doorUp: s('s2p1-up-2').start + 0.3,
    puppets: w('s2p1-up-2', 'सैकड़ों') - 0.15,
    munia: s('s2p1-up-3').start,
    muniaFace: w('s2p1-up-3', 'आँखों') - 0.2,
    // Counted breaths and the three "टक": onsets measured in the recorded takes (caption chunks are only estimates).
    breaths: [5.88, 6.76, 7.44].map((d) => s('s2p1-up-3').start + d).concat(s('s2p1-up-4').start),
    jump: s('s2p1-up-4').end + 0.03,
    run: s('s2p1-up-5').start - 0.35,
    back: w('s2p1-up-5', 'पीछे') - 0.1,
    taks: [2.52, 3.28, 3.94].map((d) => s('s2p1-up-5').start + d),
    morning: s('s2p1-morning').start - 0.8,
    bed: w('s2p1-morning', 'और बिस्तर') - 0.15,
    laptop: c1.start - 0.5,
    full: w('s2p1-cliff-1', 'बिस्तर पर मैं') - 0.1,
    double: w('s2p1-cliff-1', 'और कैमरे'),
    me: w('s2p1-cliff-1', 'मैं ही'),
    neck: w('s2p1-cliff-1', 'उसकी गर्दन'),
    // The neck turns in wooden jerks: four while he says it, two more in the silence after.
    neckSteps: [0.4, 1.0, 1.6, 2.2].map((d) => w('s2p1-cliff-1', 'उसकी गर्दन') + d).concat([c1.end + 0.45, c1.end + 1.15]),
    putla: s('s2p1-putla').start,
    putlaEnd: s('s2p1-putla').end,
    wrist: s('s2p1-cliff-2').start - 0.25,
    thread: w('s2p1-cliff-2', 'लाल धागा'),
    wristAt: w('s2p1-cliff-2', 'कलाई'),
    cut: s('s2p1-cliff-2').end + 0.35,
    cta: s('s2p1-cliff-2').end + 0.75,
  };
};
export type KeyTimes = ReturnType<typeof keyTimes>;

// The dance above: a 16s loop of a slow taal, 6 steps per 3.2s bar (matches ghunghroo-dance*.wav).
export const danceSteps = (k: KeyTimes) =>
  Array.from({ length: 5 }).flatMap((_, b) => [0, 1, 1.5, 2, 3, 3.33].map((p) => k.dance + (b * 4 + p) * 0.8));

const stepCount = (t: number, steps: number[]) => steps.reduce((a, s) => a + smooth(prog(t, s, s + 0.08)), 0);

// ---------- Cold open: CAM 2 footage, 03:12 ----------

export const ColdShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl), frame = useCurrentFrame();
  const appear = t >= k.who + 0.15 ? 1 : 0;
  const g = t > k.who && t < k.who + 0.3 ? 1 : 0;
  // Push in on the sleeper; when the other one appears, a glitch cuts back to wide.
  const push = t < k.who ? smooth(prog(t, tl.word('s2p1-cold-1', 'बिस्तर'), k.who)) : 0;
  return (
    <Glitch intensity={g}>
      <Camera progress={0} zoom={[1 + push * 0.5, 1 + push * 0.5]} origin="80% 57%" shake={2}>
        <Frame><AbhayRoomNV t={t} double={appear} shadow={0.82} /></Frame>
      </Camera>
      <Frame><FootageUI t={t} t0={start} clock={[3, 12, 7]} frame={frame} /></Frame>
    </Glitch>
  );
};

// ---------- Jaipur ----------

export const LaneShot: React.FC<ShotProps> = ({ t, start, end }) => {
  const bob = Math.sin((t - start) * 7.5) * 10;
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.05, 1.12]} y={[bob, bob]} shake={5}>
      <Frame><JaipurLane t={t} walk={(t - start) * 1.15} watchers={smooth(prog(t, start + 3, start + 6))} /></Frame>
    </Camera>
  );
};

export const HaveliShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  const open = smooth(prog(t, k.doorOpen, k.doorOpen + 1.6));
  const push = smooth(prog(t, k.doorOpen - 0.4, end));
  return (
    <Camera progress={prog(t, start, k.doorOpen)} zoom={[1.0 + push * 1.0, 1.06 + push * 1.0]} origin="50% 78%" shake={4}>
      <Frame><HaveliFacade t={t} open={open} night={0.35 + prog(t, start, end) * 0.3} eyes={smooth(prog(t, start + 2.5, start + 4))} /></Frame>
    </Camera>
  );
};

export const KadeShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.15, 1.3]} origin="50% 55%" shake={3}>
    <Frame>
      <DoorEdge t={t} />
      <g transform={`translate(${interpolate(t, [start, start + 0.6], [40, 0], clamp)} 0)`}>
        <KesarHand x={560} y={980} s={2.1} t={t} />
      </g>
    </Frame>
  </Camera>
);

// Her eyes, extreme close, not blinking.
export const EyesShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[2.3, 2.6]} origin="50% 44%" shake={2}>
    <Frame>
      <rect width={1080} height={1920} fill="#070403" />
      <KesarFace cx={540} cy={960} s={2.2} t={t} id="kEyes" smile={0} />
    </Frame>
  </Camera>
);

const talking = (tl: Timeline, t: number, ids: string[]) => (ids.some((id) => { const s = tl.seg(id); return t > s.start && t < s.end - 0.1; }) ? 1 : 0);

export const KesarShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const s = tl.seg('s2p1-kesar-1');
  const chuckle = smooth(prog(t, s.end - 1.4, s.end - 0.6));
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.18]} origin="50% 46%" shake={2}>
      <Frame>
        <rect width={1080} height={1920} fill="#070403" />
        <KesarFace cx={540} cy={900} s={1.75} t={t} id="kTalk" talk={talking(tl, t, ['s2p1-kesar-1']) * (1 - chuckle * 0.5)} smile={0.3 + chuckle * 0.9} />
      </Frame>
    </Camera>
  );
};

// ---------- The three rules ----------

export const Rule1Shot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.7, 2.5]} origin="12% 72%" shake={3}>
    <Frame><Courtyard t={t} mood="night" /></Frame>
  </Camera>
);

export const Rule2Shot: React.FC<ShotProps> = ({ t, start, end }) => {
  const lamp = 0.8 + noise2D('r2l', t * 5, 0) * 0.2;
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.4]} origin="50% 38%" shake={2}>
      <Frame>
        <defs>
          <radialGradient id="r2Lamp" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#7a4a22" stopOpacity={lamp} />
            <stop offset="100%" stopColor="#0a0604" />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#r2Lamp)" />
        <Kathputli x={540} y={700} s={3.4} kind="m" c1="#a3171c" c2="#d9a21b" c3="#c8571b" sway={noise2D('r2s', t * 0.3, 0) * 1.5} stringTop={-260} />
      </Frame>
    </Camera>
  );
};

export const Rule3Shot: React.FC<ShotProps> = ({ t, tl, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.5, 2.0]} origin="50% 52%" shake={2}>
    <Frame>
      <rect width={1080} height={1920} fill="#050302" />
      <KesarFace cx={540} cy={960} s={1.75} t={t} id="kRule" talk={talking(tl, t, ['s2p1-rule-3'])} smile={0.1} look={-0.3} />
      <rect width={1080} height={1920} fill="#000" opacity={prog(t, start, end) * 0.35} />
    </Frame>
  </Camera>
);

// ---------- The previous tenant's camera ----------

export const OldCamShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.55]} origin="56% 80%" shake={3}>
      <Frame><OldCamCorner t={t} screen={smooth(prog(t, k.camScreen, k.camScreen + 0.6))} /></Frame>
    </Camera>
  );
};

export const ClipShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const frame = useCurrentFrame(), s = tl.seg('s2p1-cam-2');
  const g = t > end - 0.35 ? 1 : t < start + 0.15 ? 0.6 : 0;
  return (
    <Glitch intensity={g}>
      <Camera progress={prog(t, start, end)} zoom={[1.05, 1.2]} shake={14}>
        <Frame><TenantClip t={t} talk={t > s.start && t < s.end ? 0.3 : 0} puppet={smooth(prog(t, tl.word('s2p1-cam-2', 'मत'), s.end))} /></Frame>
      </Camera>
      <Frame><FootageUI t={t} t0={start} clock={[0, 40, 12]} cam="CAM 1" date="08-10-2026" label="दिन 6" frame={frame} /></Frame>
    </Glitch>
  );
};

// ---------- 12:40 ----------

export const PhoneShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.0, 1.08]} shake={3}>
    <Frame><Phone screen={interpolate(t, [start, start + 0.3], [0, 1], clamp)} time="12:40" /></Frame>
  </Camera>
);

export const CeilingShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const steps = danceSteps(keyTimes(tl));
  let kick = 0;
  for (const s of steps) kick = Math.max(kick, interpolate(t, [s, s + 0.04, s + 0.3], [0, 1, 0], clamp));
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.05, 1.2]} y={[kick * 6, kick * 6]} shake={2}>
      <Frame><Ceiling t={t} steps={steps} /></Frame>
    </Camera>
  );
};

// ---------- Upstairs ----------

export const StairsShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  const climb = Math.abs(Math.sin((t - start) * 4)) * 14 * (t < k.doorUp ? 1 : 0);
  const open = smooth(prog(t, k.doorUp, k.doorUp + 1.8));
  const torch = { x: 540 + noise2D('ust', t * 0.8, 0) * 120, y: 1050 + noise2D('usty', 0, t * 0.8) * 120, r: 520 };
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.25]} y={[climb, climb]} origin="50% 55%" shake={5}>
      <Frame><UpstairsDoor t={t} open={open} torch={torch} /></Frame>
    </Camera>
  );
};

export const PuppetsShot: React.FC<ShotProps> = ({ t, start, end }) => {
  const p = prog(t, start, end);
  const torch = { x: interpolate(p, [0, 0.35, 0.7, 1], [200, 880, 300, 540]) + noise2D('pt', t * 1.2, 0) * 40, y: 950 + noise2D('pty', 0, t * 1.2) * 60, r: 560 };
  return (
    <Camera progress={p} zoom={[1.0, 1.12]} shake={4}>
      <Frame><PuppetRoom t={t} torch={torch} /></Frame>
    </Camera>
  );
};

export const MuniaShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.1, 2.3]} origin="50% 58%" shake={3}>
    <Frame><PuppetRoom t={t} torch={{ x: 540 + noise2D('mt', t, 0) * 30, y: 1080, r: 460 - prog(t, start, end) * 120 }} /></Frame>
  </Camera>
);

export const MuniaFaceShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  const lamp = 1 - smooth(prog(t, k.breaths[2], k.breaths[3])) * 0.6;
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.45]} origin="50% 47%" shake={1.5}>
      <Frame>
        <rect width={1080} height={1920} fill="#050302" />
        <MuniaFace t={t} lamp={lamp} />
        <rect width={1080} height={1920} fill="#000" opacity={smooth(prog(t, k.breaths[2], k.jump)) * 0.45} />
      </Frame>
    </Camera>
  );
};

// ⚡ "चार": her eyes go white and she lunges; a cut of the whole room, every eye on you; black.
export const JumpShot: React.FC<ShotProps> = ({ t, start }) => {
  const a = t - start;
  if (a < 0.5) {
    const lunge = 1.45 + smooth(Math.min(1, a / 0.12)) * 0.9;
    return (
      <Glitch intensity={a < 0.3 ? 1 : 0.4}>
        <Camera progress={0} zoom={[lunge, lunge]} origin="50% 47%" shake={40}>
          <Frame>
            <rect width={1080} height={1920} fill="#050302" />
            <MuniaFace t={t} eyes="glow" />
            <rect width={1080} height={1920} fill="#8a0000" opacity={0.25} />
          </Frame>
        </Camera>
      </Glitch>
    );
  }
  if (a < 1.15) {
    return (
      <Glitch intensity={a < 0.65 ? 1 : 0.3}>
        <Camera progress={0} zoom={[1.15, 1.15]} shake={24}>
          <Frame><PuppetRoom t={t} torch={{ x: 540, y: 960, r: 900 }} jump={1} /></Frame>
        </Camera>
      </Glitch>
    );
  }
  return <AbsoluteFill style={{ background: '#000' }} />;
};

// Running down; then looking back up the stairs. Each "टक" lights her up, a little closer.
export const RunShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  let lit = 0, who = 0;
  k.taks.forEach((s, i) => {
    lit = Math.max(lit, interpolate(t, [s, s + 0.03, s + 0.35], [0, 1, 0], clamp));
    if (t >= s) who = [0.15, 0.45, 0.8][i] ?? 0.8;
  });
  const fall = t < k.back;
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.08, 1.18]} shake={fall ? 30 : 6} y={[fall ? Math.sin(t * 16) * 20 : 0, 0]}>
      <Frame>
        <StairsBack t={t} who={who} lit={fall ? 0.1 : lit} />
        {fall && <rect width={1080} height={1920} fill="#000" opacity={0.45} />}
      </Frame>
    </Camera>
  );
};

// ---------- Morning ----------

export const MorningShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const feet = smooth(prog(t, tl.word('s2p1-morning', 'लाल'), tl.word('s2p1-morning', 'मेरे बिस्तर') + 0.6));
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.15]} origin="40% 75%" shake={2}>
      <Frame><Courtyard t={t} mood="morning" feet={feet} pigeons /></Frame>
    </Camera>
  );
};

export const BedShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.18, 1.0]} shake={2}>
    <Frame><BedTop feet={0.07 + smooth(prog(t, start, end - 0.6)) * 0.93} /></Frame>
  </Camera>
);

// ---------- The footage ----------

// What CAM 2 saw (cliffhanger): him asleep; the other him stands up into frame; its neck turns.
const neckTilt = (t: number, k: KeyTimes) => Math.min(95, stepCount(t, k.neckSteps) * 16);
const footageProps = (t: number, k: KeyTimes) => ({
  double: smooth(prog(t, k.double, k.double + 0.6)),
  shadow: interpolate(t, [k.double, k.me, k.me + 0.5], [0.85, 0.85, 0.15], clamp),
  tilt: neckTilt(t, k),
  paint: smooth(prog(t, k.neckSteps[4] - 0.2, k.putla)) * 0.75,
});

export const LaptopShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl), frame = useCurrentFrame();
  const z = 1 + (VIDEO_ZOOM - 1) * smooth(prog(t, k.laptop + 0.6, end));
  return (
    <Camera progress={0} zoom={[z, z]} origin={`50% ${((VIDEO.y + VIDEO.h / 2) / 1920) * 100}%`} shake={2}>
      <Frame>
        <Laptop progress={prog(t, k.laptop, k.laptop + 60)}>
          <AbhayRoomNV t={t} {...footageProps(t, k)} />
          <FootageUI t={t} t0={k.laptop} clock={[3, 12, 7]} frame={frame} />
        </Laptop>
      </Frame>
    </Camera>
  );
};

export const FootageShot: React.FC<ShotProps> = ({ t, tl, start }) => {
  const k = keyTimes(tl), frame = useCurrentFrame();
  const kick = k.neckSteps.reduce((a, s) => Math.max(a, interpolate(t, [s, s + 0.05, s + 0.25], [0, 1, 0], clamp)), 0);
  const g = kick * 0.5 + (t > k.double - 0.1 && t < k.double + 0.15 ? 0.8 : 0);
  const push = smooth(prog(t, k.me, k.putla)) * 0.25;
  return (
    <Glitch intensity={g}>
      <Camera progress={0} zoom={[1 + push, 1 + push]} origin="33% 40%" shake={2 + kick * 10}>
        <Frame><AbhayRoomNV t={t} {...footageProps(t, k)} /></Frame>
      </Camera>
      <Frame><FootageUI t={t} t0={k.laptop} clock={[3, 12, 7]} frame={frame} /></Frame>
    </Glitch>
  );
};

// ⚡ "पधारो सा…": its painted face slams into the lens.
export const PutlaShot: React.FC<ShotProps> = ({ t, tl, start }) => {
  const k = keyTimes(tl), frame = useCurrentFrame();
  const rush = smooth(Math.min(1, (t - start) / 0.18));
  const g = t - start < 0.4 ? 1 : 0.25 + Math.abs(noise2D('pg', t * 6, 0)) * 0.4;
  return (
    <Glitch intensity={g}>
      <Camera progress={0} zoom={[1, 1]} shake={18 - rush * 8}>
        <Frame>
          <AbhayRoomNV t={t} double={1} tilt={neckTilt(t, k) * (1 - rush) + rush * 10} paint={0.75 + rush * 0.25} rush={rush} shadow={0} />
          <rect width={1080} height={1920} fill="#5a0000" opacity={0.18} />
        </Frame>
      </Camera>
      <Frame><FootageUI t={t} t0={k.laptop} clock={[3, 12, 7]} frame={frame} /></Frame>
    </Glitch>
  );
};

// The red thread, from its raised hand down to his wrist. The camera follows it.
export const WristShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl), frame = useCurrentFrame();
  const thread = smooth(prog(t, k.thread - 0.2, k.wristAt + 0.3));
  const pan = smooth(prog(t, k.thread, k.wristAt + 0.4));
  const ox = ROOM_HAND[0] + (ROOM_WRIST[0] - ROOM_HAND[0]) * pan, oy = ROOM_HAND[1] + (ROOM_WRIST[1] - ROOM_HAND[1]) * pan;
  return (
    <AbsoluteFill>
      <Camera progress={0} zoom={[1.9, 1.9]} origin={`${(ox / 1080) * 100}% ${(oy / 1920) * 100}%`} shake={3}>
        <Frame><AbhayRoomNV t={t} double={1} tilt={neckTilt(t, k)} paint={0.75} shadow={0.6} thread={thread} /></Frame>
      </Camera>
      <Frame><FootageUI t={t} t0={k.laptop} clock={[3, 12, 7]} frame={frame} /></Frame>
    </AbsoluteFill>
  );
};

// ---------- CTA: the viewer's own wrist ----------

export const CtaShot: React.FC<ShotProps> = ({ t, tl, start }) => {
  const mark = smooth(prog(t, tl.seg('s2p1-cta').start, tl.seg('s2p1-cta').start + 1.6));
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill style={{ opacity: interpolate(t, [start, start + 1], [0, 0.55], clamp) }}>
        <Frame><g transform="translate(0 110)"><Wrist mark={mark} t={t} /></g></Frame>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
