// Story 2 Part 5 "सूत्रधार" (finale) shots. Opens on Part 4's last moment: the Sutradhar in front of him.
// Every event is pinned to a word in the voiceover (via the timeline).
import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { noise2D } from '@remotion/noise';
import { Camera, clamp, Glitch } from '../lib/effects';
import { KesarFace, ManFace } from '../lib/kp-people';
import { Kathputli, MuniaFace, PuppetRoom } from '../lib/kp-puppets';
import { SunnyCall } from '../lib/kp-part2';
import { AnkleClose } from '../lib/kp-part3';
import { SutradharShadow } from '../lib/kp-part4';
import { Carving, CrossbarFloor, HoldCrossbar, KeeperRoom, KesarStairs, MuniaFree, RemovedPage, ScissorsSnip, SutradharFace, ThreadRain, WhistleSnap } from '../lib/kp-part5';
import { Frame, prog, smooth, type ShotProps } from '../lib/shot-utils';
import type { Timeline } from '../lib/timeline';

export type { ShotProps };

export const keyTimes = (tl: Timeline) => {
  const s = tl.seg, w = tl.word;
  const fin = s('s2p5-final');
  return {
    title: s('s2p5-hook').end + 0.3,
    recap: s('s2p5-recap').start - 0.5,
    whistle: s('s2p5-whistle').start - 0.3,
    s1: s('s2p5-s1').start - 0.2,
    jerk: s('s2p5-jerk').start - 0.3,
    ankle5: w('s2p5-jerk', 'पर हर') - 0.1,
    fifth: w('s2p5-jerk', 'घुँघरू उगा'),
    stripes: w('s2p5-jerk', 'लकड़ी की धारियाँ'),
    kesar: s('s2p5-k1').start - 0.4,
    kesarCry: s('s2p5-k2').start - 0.3,
    snip: s('s2p5-scream').start - 0.7,
    scream: s('s2p5-scream').start,
    fall: s('s2p5-k3').start - 0.2,
    wooden: s('s2p5-k3').end + 0.2,
    fight: s('s2p5-fight').start - 0.3,
    sixth: w('s2p5-fight', 'छठा घुँघरू'),
    climb: w('s2p5-fight', 'तभी मुनिया') - 0.1,
    snip2: w('s2p5-fight', 'काट दी') - 0.4,
    aah: s('s2p5-aah').start - 0.05,
    grab: s('s2p5-grab').start - 0.3,
    jump: s('s2p5-grab').end + 0.4,
    snap: w('s2p5-face', 'मैंने सीटी') - 0.2,
    broken: w('s2p5-face', 'तोड़ दी') + 0.15,
    rain: s('s2p5-rain').start - 0.4,
    free: s('s2p5-thanks').start - 0.6,
    crawl: s('s2p5-crawl').start - 0.3,
    twitch: w('s2p5-crawl', 'शरीर हिला'),
    pick: s('s2p5-pick').start - 0.3,
    seventh: s('s2p5-seventh').start - 0.6,
    inHand: w('s2p5-seventh', 'क्योंकि अब') - 0.2,
    after: s('s2p5-end-1').start - 0.4,
    removed: w('s2p5-end-1', 'वीडियो हट') - 0.1,
    keeper: w('s2p5-end-1', 'और मैं') - 0.1,
    tired: s('s2p5-end-2').start - 0.3,
    carve: w('s2p5-end-2', 'कल रात') - 0.1,
    newFace: w('s2p5-end-2', 'एक नई लकड़ी'),
    yours: s('s2p5-yours').start - 0.3,
    eyesOpen: w('s2p5-yours', 'तुम्हारा'),
    final: fin.start - 0.4,
    scare: fin.end + 0.4,
    black: fin.end + 1.3,
    endCard: fin.end + 1.7,
  };
};
export type KeyTimes = ReturnType<typeof keyTimes>;

const flashAt = (t: number, times: number[], len = 0.3) => times.reduce((a, s) => Math.max(a, interpolate(t, [s, s + 0.03, s + len], [0, 1, 0], clamp)), 0);
const talking = (tl: Timeline, t: number, ids: string[]) => (ids.some((id) => { const s = tl.seg(id); return t > s.start && t < s.end - 0.1; }) ? 1 : 0);

// The bone whistle at his lips, drawn over the shadow (head at 540,1020 when fully risen).
const Whistle: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x={500} y={1062} width={80} height={16} rx={7} fill="#e8e0cc" opacity={0.85 + noise2D('wh', t * 10, 0) * 0.15} />
    <circle cx={540} cy={1060} r={40} fill="#ffd28a" opacity={0.08} />
  </g>
);

export const HookShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.0, 1.15]} origin="50% 55%" shake={3}>
    <Frame><SutradharShadow t={t} rise={1} threads={1} /></Frame>
  </Camera>
);

export const RecapShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <AbsoluteFill style={{ filter: 'saturate(0.6)' }}>
    <Camera progress={prog(t, start, end)} zoom={[1.4, 1.8]} origin="50% 53%" shake={3}>
      <Frame><SutradharShadow t={t} rise={1} threads={1} /></Frame>
    </Camera>
  </AbsoluteFill>
);

// Face-off: the whistle at his lips; his boli.
export const WhistleShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[2.0, 2.6]} origin="50% 55%" shake={2}>
    <Frame><SutradharShadow t={t} rise={1} threads={1} /><Whistle t={t} /></Frame>
  </Camera>
);

// He jerks the crossbar; a fifth ghunghroo grows; wood-grain creeps down his calf.
export const JerkShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  if (t < k.ankle5) {
    const kick = flashAt(t, [start + 0.3, start + 1.1], 0.35);
    return (
      <Camera progress={prog(t, start, k.ankle5)} zoom={[1.4 + kick * 0.1, 1.5 + kick * 0.1]} origin="50% 45%" shake={4 + kick * 30}>
        <Frame><SutradharShadow t={t} rise={1} threads={1} /></Frame>
      </Camera>
    );
  }
  return (
    <Camera progress={prog(t, k.ankle5, end)} zoom={[1.1, 1.35]} origin="50% 55%" shake={5}>
      <Frame><AnkleClose t={t} count={4 + smooth(prog(t, k.fifth - 0.2, k.fifth + 0.3))} night thread="#141010" jingle={1} wood={smooth(prog(t, k.stripes - 0.3, end))} /></Frame>
    </Camera>
  );
};

// Kesar Bai on the stairs, fighting her own threads, scissors in hand.
export const KesarShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.0, 1.15]} origin="50% 40%" shake={4}>
    <Frame><KesarStairs t={t} fight={1} /></Frame>
  </Camera>
);

export const KesarCryShot: React.FC<ShotProps> = ({ t, tl, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.0, 1.2]} origin="50% 46%" shake={3}>
    <Frame>
      <rect width={1080} height={1920} fill="#0a0604" />
      <KesarFace cx={540} cy={900} s={1.75} t={t} id="k5cry" talk={talking(tl, t, ['s2p5-k2'])} smile={0} tears={1} />
    </Frame>
  </Camera>
);

// "खच!": she cuts her own threads.
export const SnipShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={0} zoom={[1.1, 1.1]} shake={t > end - 0.2 ? 20 : 3}>
    <Frame><ScissorsSnip t={t} close={smooth(prog(t, start + 0.1, end - 0.12))} /></Frame>
  </Camera>
);

// The Sutradhar shrieks.
export const ScreamShot: React.FC<ShotProps> = ({ t, start }) => (
  <Glitch intensity={t - start < 0.4 ? 1 : 0.3}>
    <Camera progress={0} zoom={[1.6, 1.6]} origin="50% 53%" shake={30}>
      <Frame>
        <SutradharShadow t={t} rise={1} threads={1} />
        <rect width={1080} height={1920} fill="#8a0000" opacity={0.25} />
      </Frame>
    </Camera>
  </Glitch>
);

// Falling, telling him the last rule, turning to wood as she speaks.
export const FallShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.25]} origin="50% 46%" shake={t > k.wooden ? 10 : 2}>
      <Frame>
        <rect width={1080} height={1920} fill="#0a0604" />
        <g transform={`rotate(${smooth(prog(t, start, end)) * -14} 540 900)`}>
          <KesarFace cx={540} cy={900} s={1.75} t={t} id="k5fall" talk={talking(tl, t, ['s2p5-k3']) * 0.5} smile={0} tears={1}
            down={0.4} wood={smooth(prog(t, tl.seg('s2p5-k3').start + 1, k.wooden))} />
        </g>
      </Frame>
    </Camera>
  );
};

// The whole haveli dances above; Munia climbs his arm; snip; "आह—!"
export const FightShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  if (t < k.climb) {
    return (
      <Camera progress={prog(t, start, k.climb)} zoom={[1.0, 1.1]} shake={14}>
        <Frame><PuppetRoom t={t * 4} torch={{ x: 540 + Math.sin(t * 3) * 200, y: 950, r: 700 }} turn={0.5 + 0.5 * Math.sin(t * 6)} munia={false} /></Frame>
      </Camera>
    );
  }
  if (t < k.snip2) {
    const climb = prog(t, k.climb, k.snip2);
    return (
      <Camera progress={climb} zoom={[1.3, 1.5]} origin="60% 45%" shake={6}>
        <Frame>
          <SutradharShadow t={t} rise={1} threads={1} />
          <Kathputli x={760 - climb * 60} y={1260 - climb * 380} s={0.45} kind="f" c1="#1f7a3a" c2="#2d6a2c" c3="#3f8f45" scratched stringTop={-60} headTilt={-20} />
        </Frame>
      </Camera>
    );
  }
  if (t < k.aah) {
    return (
      <Camera progress={0} zoom={[1.1, 1.1]} shake={t > k.aah - 0.15 ? 20 : 3}>
        <Frame><ScissorsSnip t={t} close={smooth(prog(t, k.snip2 + 0.05, k.aah - 0.1))} /></Frame>
      </Camera>
    );
  }
  return (
    <Glitch intensity={t - k.aah < 0.3 ? 0.8 : 0}>
      <Camera progress={prog(t, k.aah, end)} zoom={[1.3, 1.45]} origin="50% 46%" shake={14}>
        <Frame>
          <rect width={1080} height={1920} fill="#04050a" />
          <MuniaFace t={t} tug={1} tears={1} />
          <path d="M -20 -400 L 30 -100 L -10 120 L 40 380" transform="translate(540 960)" stroke="#0a0505" strokeWidth={10} fill="none" />
          <rect width={1080} height={1920} fill="#5a0000" opacity={0.25} />
        </Frame>
      </Camera>
    </Glitch>
  );
};

// He lunges for the whistle; his hand comes up into the frame.
export const GrabShot: React.FC<ShotProps> = ({ t, start, end }) => {
  const reach = smooth(prog(t, start + 0.2, start + 1.4));
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.6, 2.4]} origin="50% 55%" shake={8}>
      <Frame>
        <SutradharShadow t={t} rise={1} threads={1} />
        <Whistle t={t} />
        <g transform={`translate(${(1 - reach) * 260} ${(1 - reach) * 700})`}>
          <path d="M 900 1960 C 860 1700 760 1420 660 1230" stroke="#6a4a38" strokeWidth={80} strokeLinecap="round" fill="none" />
          <ellipse cx={640} cy={1180} rx={70} ry={58} fill="#8a6048" transform="rotate(-35 640 1180)" />
          {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${600 + k * 22} ${1150 - k * 12} q ${-30 - k * 4} -40 ${-40 - k * 6} -${70 - k * 6}`} stroke="#8a6048" strokeWidth={24 - k * 2} strokeLinecap="round" fill="none" />)}
          <path d="M 700 1200 q 40 -30 30 -80" stroke="#8a6048" strokeWidth={26} strokeLinecap="round" fill="none" />
        </g>
      </Frame>
    </Camera>
  );
};

// ⚡ The face: bare wood, one painted eye, one unfinished. Then the whistle snapped.
export const FaceShot: React.FC<ShotProps> = ({ t, tl, start }) => {
  const k = keyTimes(tl);
  if (t >= k.snap) {
    return (
      <Camera progress={0} zoom={[1.1, 1.1]} shake={t > k.broken ? Math.max(4, 30 - (t - k.broken) * 40) : 6}>
        <Frame><WhistleSnap t={t} snap={smooth(prog(t, k.snap + 0.2, k.broken))} /></Frame>
      </Camera>
    );
  }
  const a = t - start;
  return (
    <Glitch intensity={a < 0.3 ? 1 : 0}>
      <Camera progress={prog(t, start + 0.5, k.snap)} zoom={[1.0, 1.15]} origin="45% 44%" shake={Math.max(3, 40 - a * 60)}>
        <Frame><SutradharFace t={t} whistle={0} lunge={smooth(Math.min(1, a / 0.15)) * (1 - smooth(prog(a, 0.15, 0.7)) * 0.7)} /></Frame>
      </Camera>
    </Glitch>
  );
};

export const RainShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.0, 1.1]} shake={2}>
    <Frame><ThreadRain t={t} fall={smooth(prog(t, start + 0.4, end - 1.5))} /></Frame>
  </Camera>
);

export const FreeShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.2, 1.35]} origin="50% 46%" shake={1}>
    <Frame><MuniaFree t={t} free={smooth(prog(t, start + 0.3, start + 2.2))} /></Frame>
  </Camera>
);

export const CrawlShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.2]} origin="50% 60%" shake={2}>
      <Frame><CrossbarFloor t={t} crawl={smooth(prog(t, start + 0.5, end))} twitch={t > k.twitch ? 1 : 0} /></Frame>
    </Camera>
  );
};

export const PickShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.0, 1.1]} shake={3}>
    <Frame><HoldCrossbar t={t} long={0} lift={smooth(prog(t, start + 0.3, end))} /></Frame>
  </Camera>
);

// The seventh ghunghroo… and he is not wood: the strings are in his hand now.
export const SeventhShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  if (t < k.inHand) {
    return (
      <Camera progress={prog(t, start, k.inHand)} zoom={[1.1, 1.4]} origin="50% 60%" shake={3}>
        <Frame><AnkleClose t={t} count={6 + smooth(prog(t, start + 0.3, start + 0.8))} night thread="#141010" jingle={1} wood={1} /></Frame>
      </Camera>
    );
  }
  return (
    <Camera progress={prog(t, k.inHand, end)} zoom={[1.0, 1.15]} origin="55% 45%" shake={2}>
      <Frame><HoldCrossbar t={t} long={0.2} lift={1} /></Frame>
    </Camera>
  );
};

// After: Sunny's wrist is clean; the video is gone; and he is still in the haveli, every night at 12:40.
export const AfterShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  if (t < k.removed) return <Camera progress={0} zoom={[1, 1]} shake={2}><Frame><SunnyCall t={t} talk={0} elapsed={12} wrist={1} clean /></Frame></Camera>;
  if (t < k.keeper) return <Camera progress={prog(t, k.removed, k.keeper)} zoom={[1, 1.05]} shake={2}><Frame><RemovedPage /></Frame></Camera>;
  return (
    <Camera progress={prog(t, k.keeper, end)} zoom={[1.0, 1.2]} origin="50% 55%" shake={2}>
      <Frame><KeeperRoom t={t} /></Frame>
    </Camera>
  );
};

// His hands are tired; at night they carve by themselves; a face is coming up out of the wood.
export const TiredShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  if (t < k.carve) {
    return (
      <Camera progress={prog(t, start, k.carve)} zoom={[1.1, 1.3]} origin="58% 50%" shake={2}>
        <Frame><HoldCrossbar t={t} long={1} lift={1} /></Frame>
      </Camera>
    );
  }
  return (
    <Camera progress={prog(t, k.carve, end)} zoom={[1.0, 1.25]} origin="50% 46%" shake={2}>
      <Frame><Carving t={t} face={smooth(prog(t, k.newFace, end))} /></Frame>
    </Camera>
  );
};

export const YoursShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.4, 1.8]} origin="50% 45%" shake={2}>
      <Frame><Carving t={t} face={1} eyes={smooth(prog(t, k.eyesOpen, k.eyesOpen + 0.15))} /></Frame>
    </Camera>
  );
};

// "नया किराएदार चाहिए…": Abhay himself, painted now, smiling at you.
export const FinalShot: React.FC<ShotProps> = ({ t, tl, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.0, 1.3]} origin="50% 44%" shake={2}>
    <Frame>
      <KeeperRoom t={t} />
      <rect width={1080} height={1920} fill="#000" opacity={0.55} />
      <ManFace cx={540} cy={880} s={1.6} t={t} id="keeperFace" paint={0.75} talk={talking(tl, t, ['s2p5-final'])} tilt={8} />
    </Frame>
  </Camera>
);

// ⚡ The last one: every puppet's eyes on you, then his painted face into the lens. Black.
export const ScareShot: React.FC<ShotProps> = ({ t, start }) => {
  const a = t - start;
  if (a < 0.3) {
    return (
      <Glitch intensity={1}>
        <Camera progress={0} zoom={[1.2 + a, 1.2 + a]} shake={30}>
          <Frame><PuppetRoom t={t} torch={{ x: 540, y: 960, r: 900 }} jump={1} /></Frame>
        </Camera>
      </Glitch>
    );
  }
  const rush = smooth(Math.min(1, (a - 0.3) / 0.15));
  return (
    <Glitch intensity={a < 0.6 ? 1 : 0.3}>
      <Camera progress={0} zoom={[1, 1]} shake={24}>
        <Frame>
          <rect width={1080} height={1920} fill="#050303" />
          <ManFace cx={540} cy={960} s={1.4 + rush * 2.2} t={t} id="lastFace" paint={1} eyes="shine" headOnly />
          <rect width={1080} height={1920} fill="#6a0000" opacity={0.2} />
        </Frame>
      </Camera>
    </Glitch>
  );
};

export const EndCardShot: React.FC<ShotProps> = ({ t, start }) => (
  <AbsoluteFill style={{ background: '#000' }}>
    <AbsoluteFill style={{ opacity: interpolate(t, [start, start + 1.5], [0, 0.3], clamp) }}>
      <Frame><KeeperRoom t={t} /></Frame>
    </AbsoluteFill>
  </AbsoluteFill>
);
