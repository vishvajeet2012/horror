// Story 2 Part 3 "सात घुँघरू" shots. Opens right where Part 2 cut: his hands pulled up in the dark.
// Every event is pinned to a word in the voiceover (via the timeline).
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { noise2D } from '@remotion/noise';
import { Camera, clamp, FilmDamage, Glitch } from '../lib/effects';
import { KesarFace, ManFace } from '../lib/kp-people';
import { MuniaFace } from '../lib/kp-puppets';
import { HaveliFacade } from '../lib/kp-places';
import { Ankles, CeilingDark } from '../lib/kp-part2';
import { ABHAY_PUPPET, AbhayPuppetClose, AnkleClose, BedBelt, BoliPalm, DancingAbhay, Darbar, DawnTemple, FeetWalking, Mirror, PuppetShop } from '../lib/kp-part3';
import { Frame, prog, smooth, type ShotProps } from '../lib/shot-utils';
import type { Timeline } from '../lib/timeline';
import { Phone } from '../s1p1/shots';

export type { ShotProps };

export const keyTimes = (tl: Timeline) => {
  const s = tl.seg, w = tl.word;
  const d1 = s('s2p3-dance-1').start, d2 = s('s2p3-dance-2').start, aarti = s('s2p3-aarti').start, resist = s('s2p3-resist').start;
  const belt = s('s2p3-belt').start, g4 = s('s2p3-g4').end, m2 = s('s2p3-mirror-2').start, putla = s('s2p3-putla');
  return {
    title: s('s2p3-hook').end + 0.3,
    recap: s('s2p3-recap').start - 0.5,
    dance: s('s2p3-dance-1').start - 0.4,
    // Word onsets measured in the recorded takes (caption chunks are only estimates).
    neck: d1 + 0.2,
    leg: d1 + 1.9,
    ankle1: d1 + 5.9,
    joints: d2 - 0.3,
    karak: d2 + 2.45,
    jerks: [0.3, 1.0, 1.7, 2.45, 3.3, 4.4].map((d) => d2 + d),
    munia: s('s2p3-munia').start - 0.2,
    resist: resist - 0.3,
    hours: resist + 3.6,
    aarti: aarti - 0.2,
    bells: aarti + 2.0,
    slack: aarti + 4.0,
    morning: s('s2p3-morning').start - 0.6,
    second: w('s2p3-morning', 'दो घुँघरू'),
    shop: s('s2p3-shop').start - 0.4,
    drop: w('s2p3-shop', 'छूट गई') - 0.25,
    g1: s('s2p3-g1').start - 0.2,
    darbar: s('s2p3-g2').start - 0.3,
    nostrings: [w('s2p3-g2', 'कठपुतली बिना'), w('s2p3-g2', 'के नाचेगी')] as [number, number],
    wood: [w('s2p3-g2', 'उसने इंसानों'), s('s2p3-g2').end] as [number, number],
    rule5: s('s2p3-g3').start - 0.3,
    boli: s('s2p3-g4').start - 0.2,
    turnStart: g4 + 0.5,
    jump: g4 + 1.5,
    face: s('s2p3-face').start - 0.2,
    evening: s('s2p3-evening').start - 0.3,
    shops: w('s2p3-evening', 'और हर दुकान') - 0.2,
    door: s('s2p3-kesar').start - 1.0,
    kesar: s('s2p3-kesar').start,
    belt: belt - 0.3,
    phone: w('s2p3-belt', 'बारह चालीस') - 0.2,
    whistle: belt + 3.9,
    blank: belt + 5.1,
    cutBelt: s('s2p3-mirror-1').start - 0.4,
    mirror: w('s2p3-mirror-1', 'तो मैं') - 0.1,
    cheeks: w('s2p3-mirror-1', 'लाल गाल'),
    smile: w('s2p3-mirror-1', 'और एक चौड़ी'),
    scream: m2 - 0.2,
    reflection: m2 + 1.1,
    putla: putla.start,
    putlaEnd: putla.end,
    ankle3: putla.end + 0.6,
    cut: putla.end + 2.3,
    cta: putla.end + 2.8,
  };
};
export type KeyTimes = ReturnType<typeof keyTimes>;

const flashAt = (t: number, times: number[], len = 0.3) => times.reduce((a, s) => Math.max(a, interpolate(t, [s, s + 0.03, s + len], [0, 1, 0], clamp)), 0);

// ---------- The dance ----------

// Puppet-jerk pose over time: everything moves in snaps, not smoothly.
const pose = (t: number, k: KeyTimes) => {
  const snap = (x: number) => Math.floor(x * 3) / 3 + smooth((x * 3) % 1) * (1 / 3);
  const neck = smooth(prog(t, k.neck, k.neck + 0.25)) * 34 + noise2D('dn', Math.floor(t * 3), 0) * 6;
  const lift = smooth(prog(t, k.leg, k.leg + 0.3)) * (0.75 + 0.25 * Math.sin(t * 7));
  const armR = snap(0.5 + 0.5 * Math.sin(t * 2.2)), armL = snap(0.5 + 0.5 * Math.sin(t * 1.7 + 2));
  return { neck, lift, armR, armL };
};

export const HookShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.1]} shake={4}>
      <Frame><DancingAbhay t={t} {...pose(t, k)} neck={20 + Math.sin(t * 3) * 10} lift={0.5 + 0.5 * Math.sin(t * 4)} /></Frame>
    </Camera>
  );
};

// Part 2's last moment again: the thing up in the dark calling his name.
export const RecapShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const s = tl.seg('s2p3-recap');
  const syll = [0.08, 1.3, 3.0].map((d) => s.start + d);
  return (
    <AbsoluteFill style={{ filter: 'saturate(0.6)' }}>
      <Camera progress={prog(t, start, end)} zoom={[1.0, 1.12]} origin="50% 10%" shake={4}>
        <Frame><CeilingDark t={t} reveal={flashAt(t, syll, 0.6) * 0.6} threads={1} /></Frame>
      </Camera>
    </AbsoluteFill>
  );
};

export const DanceShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  const p = pose(t, k);
  const kick = flashAt(t, [k.neck, k.leg], 0.3);
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0 + kick * 0.04, 1.15 + kick * 0.04]} origin="50% 55%" shake={3 + kick * 16}>
      <Frame><DancingAbhay t={t} {...p} /></Frame>
    </Camera>
  );
};

// "मेरे अपने पैर से आई": his own ankle, the first ghunghroo ringing on it.
export const Ankle1Shot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.2, 1.35]} origin="50% 66%" shake={6}>
    <Frame><AnkleClose t={t} count={1} night lift={0.3 + 0.3 * Math.abs(Math.sin((t - start) * 5))} jingle={1} /></Frame>
  </Camera>
);

// "करक": in close on his arm and shoulder, every jerk a snap.
export const JointsShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  const kick = flashAt(t, k.jerks, 0.25);
  const n = k.jerks.filter((j) => t >= j).length;
  return (
    <Camera progress={0} zoom={[2.1 + kick * 0.1, 2.1 + kick * 0.1]} origin="62% 45%" shake={3 + kick * 24}>
      <Frame><DancingAbhay t={t} neck={20 + (n % 2) * 20} lift={(n % 3) / 3} armL={(n % 2) * 0.8} armR={((n + 1) % 3) / 2} /></Frame>
    </Camera>
  );
};

// Munia from the dark corner: "पैर मत उठाना!"
export const MuniaShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.3, 1.5]} origin="50% 46%" shake={10}>
    <Frame>
      <rect width={1080} height={1920} fill="#04050a" />
      <MuniaFace t={t} tug={0.4 + 0.4 * Math.abs(Math.sin((t - start) * 6))} tears={0.6} />
      <rect width={1080} height={1920} fill="#0a1a40" opacity={0.35} />
    </Frame>
  </Camera>
);

// Feet pressed into the floor, threads yanking at both ankles; then the hours flicking past.
export const ResistShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  if (t >= k.hours) {
    const times = ['1:12', '1:58', '2:41', '3:30', '4:17', '4:52'];
    const i = Math.min(times.length - 1, Math.floor((t - k.hours) / 0.28));
    return (
      <Camera progress={0} zoom={[1.05, 1.05]} shake={3}>
        <Frame><Phone screen={1} time={times[i]} day="गुरुवार" /></Frame>
      </Camera>
    );
  }
  const strain = Math.abs(noise2D('rs', t * 8, 0));
  return (
    <Camera progress={prog(t, start, k.hours)} zoom={[1.0, 1.15]} origin="50% 55%" shake={6 + strain * 10}>
      <Frame>
        <Ankles t={t} marks={1} bell={1} />
        {[380, 700].map((x) => <line key={x} x1={x} y1={1040} x2={x + (strain - 0.5) * 20} y2={-100} stroke="#e8edff" strokeWidth={3} opacity={0.75} />)}
        <rect width={1080} height={1920} fill="#0a1a40" opacity={0.5} />
      </Frame>
    </Camera>
  );
};

export const AartiShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.08]} origin="50% 70%" shake={2}>
      <Frame><DawnTemple t={t} slack={smooth(prog(t, k.slack, k.slack + 1.2))} /></Frame>
    </Camera>
  );
};

export const MorningShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.1, 1.4]} origin="50% 68%" shake={2}>
      <Frame><AnkleClose t={t} count={1 + smooth(prog(t, k.second - 0.3, k.second + 0.4))} thread="#141010" /></Frame>
    </Camera>
  );
};

// ---------- Gangaram ----------

export const ShopShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.12]} origin="60% 70%" shake={2}>
      <Frame><PuppetShop t={t} drop={prog(t, k.drop, k.drop + 0.7)} /></Frame>
    </Camera>
  );
};

const talkOf = (tl: Timeline, t: number, ids: string[]) => (ids.some((id) => { const s = tl.seg(id); return t > s.start && t < s.end - 0.1; }) ? 1 : 0);

export const GangaramShot: React.FC<ShotProps> = ({ t, tl, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[2.0, 2.3]} origin="50% 64%" shake={2}>
    <Frame><PuppetShop t={t} drop={1} talk={talkOf(tl, t, ['s2p3-g1', 's2p3-g3', 's2p3-g4'])} /></Frame>
  </Camera>
);

export const DarbarShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  return (
    <AbsoluteFill>
      <Camera progress={prog(t, start, end)} zoom={[1.0, 1.2]} origin="50% 45%" shake={3}>
        <Frame><Darbar t={t} nostrings={smooth(prog(t, k.nostrings[0], k.nostrings[1]))} wood={smooth(prog(t, k.wood[0], k.wood[1]))} /></Frame>
      </Camera>
      <FilmDamage />
    </AbsoluteFill>
  );
};

export const BoliShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.0, 1.3]} origin="55% 66%" shake={2}>
    <Frame><BoliPalm t={t} /></Frame>
  </Camera>
);

// ⚡ Up on the wall, one puppet turns its head: it has his face.
const PUPPET_ORIGIN = `${(ABHAY_PUPPET[0] / 1080) * 100}% ${(ABHAY_PUPPET[1] / 1920) * 100}%`;
export const TurnShot: React.FC<ShotProps> = ({ t, tl, start }) => {
  const k = keyTimes(tl);
  if (t < k.jump) {
    const z = 1.6 + prog(t, start, k.jump) * 0.9;
    return (
      <Camera progress={0} zoom={[z, z]} origin={PUPPET_ORIGIN} shake={3}>
        <Frame><PuppetShop t={t} keeper={false} abhay={1} turn={smooth(prog(t, k.turnStart, k.jump))} /></Frame>
      </Camera>
    );
  }
  const a = t - k.jump;
  return (
    <Glitch intensity={a < 0.3 ? 1 : 0}>
      <Camera progress={0} zoom={[1.0, 1.0]} shake={Math.max(4, 40 - a * 60)}>
        <Frame><AbhayPuppetClose t={t} lunge={smooth(Math.min(1, a / 0.15)) * (1 - smooth(prog(a, 0.15, 0.6)) * 0.6)} /></Frame>
      </Camera>
    </Glitch>
  );
};

export const FaceShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.1, 1.35]} origin="50% 46%" shake={2}>
    <Frame><AbhayPuppetClose t={t} lunge={0.25} tilt={smooth(prog(t, start + 2.5, end)) * 14} /></Frame>
  </Camera>
);

// ---------- Evening: his feet take him back ----------

export const FeetShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={0} zoom={[1.05, 1.05]} shake={5}>
    <Frame><FeetWalking t={t} step={(t - start) * 1.3} /></Frame>
  </Camera>
);

// Passing a puppet shop: every head on the wall turns to follow him.
export const ShopsTurnShot: React.FC<ShotProps> = ({ t, start, end }) => {
  const p = prog(t, start, end), x = interpolate(p, [0, 1], [260, -260]);
  return (
    <Camera progress={0} zoom={[1.25, 1.25]} x={[x, x]} shake={4}>
      <Frame><PuppetShop t={t} keeper={false} dusk look={[540 - x / 1.25, 1500]} /></Frame>
    </Camera>
  );
};

export const DoorShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  if (t < k.kesar - 0.1) {
    return (
      <Camera progress={prog(t, start, k.kesar)} zoom={[1.3, 1.8]} origin="50% 78%" shake={3}>
        <Frame><HaveliFacade t={t} open={1} night={0.6} /></Frame>
      </Camera>
    );
  }
  return (
    <Camera progress={prog(t, k.kesar, end)} zoom={[1.0, 1.15]} origin="50% 46%" shake={2}>
      <Frame>
        <rect width={1080} height={1920} fill="#120806" />
        <KesarFace cx={540} cy={900} s={1.75} t={t} id="k3" talk={talkOf(tl, t, ['s2p3-kesar'])} smile={1} />
      </Frame>
    </Camera>
  );
};

// ---------- The belt, the mirror ----------

export const BeltShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  if (t >= k.phone) {
    const fade = 1 - smooth(prog(t, k.blank, k.blank + 0.8));
    return (
      <AbsoluteFill style={{ opacity: fade }}>
        <Camera progress={prog(t, k.phone, end)} zoom={[1.0, 1.25]} shake={3}>
          <Frame><Phone screen={1} time="12:40" day="गुरुवार" /></Frame>
        </Camera>
      </AbsoluteFill>
    );
  }
  return (
    <Camera progress={prog(t, start, k.phone)} zoom={[1.0, 1.15]} origin="60% 55%" shake={2}>
      <Frame><BedBelt t={t} cut={0} /></Frame>
    </Camera>
  );
};

export const CutBeltShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.2, 1.3]} origin="60% 58%" shake={4}>
    <Frame><BedBelt t={t} cut={1} /></Frame>
  </Camera>
);

// The reflection: his face, painted. Before "मैं चीख़ रहा था" it is just him; after, it smiles back.
const Reflection: React.FC<{ t: number; calm: number; lunge?: number }> = ({ t, calm, lunge = 0 }) => (
  <g>
    <rect width={1080} height={1920} fill="#0c0a10" />
    <rect x={190} y={1100} width={700} height={400} fill="#1a1424" />
    <ManFace cx={540} cy={860 + lunge * 80} s={1.55 + lunge * 1.6} t={t} id={calm > 0.5 ? 'reflCalm' : 'refl'} paint={1}
      eyes={calm > 0.5 ? 'open' : 'wide'} tilt={calm * 12} look={calm > 0.5 ? 0 : -0.4} />
  </g>
);

export const MirrorShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  const o1 = smooth(prog(t, k.cheeks - 0.2, k.cheeks + 0.6)), o2 = smooth(prog(t, k.smile - 0.2, k.smile + 0.6));
  const z = 1.0 + o1 * 0.5 - o2 * 0.2;
  const oy = 46 + o2 * 6;
  return (
    <Camera progress={0} zoom={[z, z]} origin={`50% ${oy}%`} shake={3}>
      <Frame><Mirror t={t} crack={0}><Reflection t={t} calm={0} /></Mirror></Frame>
    </Camera>
  );
};

// "मैं चीख़ रहा था": the real him, screaming under the paint.
export const ScreamShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.2, 1.35]} origin="50% 45%" shake={14}>
    <Frame>
      <rect width={1080} height={1920} fill="#0c0a10" />
      <ManFace cx={540} cy={900} s={1.7} t={t} id="screamer" paint={1} eyes="wide" scream={1} />
    </Frame>
  </Camera>
);

// "…मुस्कुरा रहा था": the reflection, calm, head tilted like a puppet's, smiling at you.
// ⚡ "चार घुँघरू और…": it lunges and the glass cracks.
export const SmileShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  const lunge = smooth(Math.min(1, Math.max(0, (t - k.putla) / 0.2)));
  const crack = smooth(prog(t, k.putla + 0.1, k.putla + 0.6));
  const g = t >= k.putla && t < k.putla + 0.35 ? 1 : 0;
  return (
    <Glitch intensity={g}>
      <Camera progress={prog(t, start, k.putla)} zoom={[1.0, 1.25]} origin="50% 46%" shake={t >= k.putla ? 14 : 2}>
        <Frame><Mirror t={t} crack={crack}><Reflection t={t} calm={1} lunge={lunge} /></Mirror></Frame>
      </Camera>
    </Glitch>
  );
};

// The third ghunghroo, then black.
export const Ankle3Shot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.2, 1.45]} origin="50% 66%" shake={3}>
    <Frame><AnkleClose t={t} count={2 + smooth(prog(t, start + 0.3, start + 0.8))} night thread="#141010" /></Frame>
  </Camera>
);

export const CtaShot: React.FC<ShotProps> = ({ t, start }) => (
  <AbsoluteFill style={{ background: '#000' }}>
    <AbsoluteFill style={{ opacity: interpolate(t, [start, start + 1.2], [0, 0.35], clamp) }}>
      <Frame><Mirror t={t} crack={1}><Reflection t={t} calm={1} /></Mirror></Frame>
    </AbsoluteFill>
  </AbsoluteFill>
);
