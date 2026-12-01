// Story 2 Part 2 "डोर" shots. Opens the morning after Part 1's footage: the red mark on his wrist.
// Every event is pinned to a word in the voiceover (via the timeline).
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { noise2D } from '@remotion/noise';
import { Camera, clamp, Glitch } from '../lib/effects';
import { FootageUI } from '../lib/footage';
import { KesarFace, ManFace, Wrist } from '../lib/kp-people';
import { MuniaFace, PuppetRoom } from '../lib/kp-puppets';
import { AbhayRoomNV, Courtyard, HaveliFacade, JaipurLane } from '../lib/kp-places';
import {
  Ankles, BulbRoom, CeilingDark, ChaiStall, GhunghrooFloor, HandsPOV, JaaliClose, JaaliMask, JaaliWindow, KESAR_SEATED_HANDS,
  KesarDancer, KesarNeedle, KesarSeated, Newspaper, SunnyCall, SunWindow,
} from '../lib/kp-part2';
import { Frame, prog, smooth, type ShotProps } from '../lib/shot-utils';
import type { Timeline } from '../lib/timeline';
import { Phone } from '../s1p1/shots';

export type { ShotProps };

export const keyTimes = (tl: Timeline) => {
  const s = tl.seg, w = tl.word;
  const lanes = s('s2p2-lanes').start, again = s('s2p2-again').start, turn = s('s2p2-turn').start, laugh = s('s2p2-laugh').start;
  const hands = s('s2p2-hands'), abhay = s('s2p2-abhay').start;
  return {
    title: s('s2p2-hook').end + 0.3,
    recap: s('s2p2-recap').start - 0.5,
    wrists: s('s2p2-marks').start - 0.3,
    ankles: w('s2p2-marks', 'और दोनों') - 0.1,
    rule3: w('s2p2-marks', 'तीसरा'),
    sun: w('s2p2-marks', 'सूरज…') - 0.1,
    run: s('s2p2-run').start - 0.3,
    needle: w('s2p2-run', 'केसर') - 0.15,
    seated: w('s2p2-run', 'उन्होंने') - 0.15,
    kesar: s('s2p2-kesar').start - 0.3,
    lanes: lanes - 0.5,
    // Word onsets measured in the recorded takes (caption chunks are only estimates).
    turns: [0.3, 1.7, 2.48].map((d) => lanes + d),
    gate: lanes + 4.2,
    again: [0.06, 1.08, 1.9].map((d) => again + d),
    chai: s('s2p2-chai-1').start - 0.4,
    cupDown: w('s2p2-chai-1', 'उसने कप'),
    chaiClose: s('s2p2-chai-2').start - 0.2,
    empty: w('s2p2-chai-2', 'बीस साल') - 0.1,
    sunny: s('s2p2-sunny-1').start - 0.6,
    share: w('s2p2-sunny-1', 'जब तू') - 0.2,
    heads: w('s2p2-sunny-1', 'सारी'),
    headsDone: w('s2p2-sunny-1', 'मुड़ी थी') + 0.4,
    circle: w('s2p2-sunny-1', 'और हरे'),
    circleDone: s('s2p2-sunny-1').end,
    paper: s('s2p2-sunny-2').start - 0.3,
    munia: w('s2p2-sunny-2', 'मुनिया।'),
    green: w('s2p2-sunny-2', 'हरा लहँगा'),
    bells: w('s2p2-sunny-2', 'और कमरे') - 0.1,
    phone: s('s2p2-night').start - 0.5,
    window: w('s2p2-night', 'इस बार') - 0.2,
    dance: w('s2p2-night', 'इस बार') - 0.5,
    song: s('s2p2-song').start,
    ghoomar: s('s2p2-ghoomar').start - 0.3,
    feet: w('s2p2-ghoomar', 'उनके पैर'),
    threadsUp: w('s2p2-ghoomar', 'उनकी कलाइयों'),
    crawl: s('s2p2-crawl').start - 0.3,
    bend: w('s2p2-crawl', 'मुड़ा'),
    hole: w('s2p2-crawl', 'छेद से'),
    crawlEnd: s('s2p2-crawl').end,
    turn: turn - 0.3,
    taks: [2.38, 3.0, 3.6].map((d) => turn + d),
    hee: [0.08, 0.86, 2.02].map((d) => laugh + d),
    bed: s('s2p2-laugh').end + 0.5,
    bhaiya: s('s2p2-bhaiya').start,
    jump: s('s2p2-bhaiya').end + 0.25,
    cry: s('s2p2-cry').start - 0.3,
    dark: s('s2p2-cry').end + 0.4,
    bulbOff: s('s2p2-cry').end + 1.3,
    syllables: [0.08, 1.3, 3.0].map((d) => abhay + d),
    scream: s('s2p2-scream').start,
    hands: hands.start - 0.3,
    curl: [hands.start + 0.9, hands.start + 2.0] as [number, number],
    raise: w('s2p2-hands', 'ऊपर उठने'),
    yank: w('s2p2-hands', 'किसी ने डोर'),
    karak: hands.end + 0.25,
    cut: hands.end + 0.45,
    cta: hands.end + 1.0,
  };
};
export type KeyTimes = ReturnType<typeof keyTimes>;

const flashAt = (t: number, times: number[], len = 0.3) => times.reduce((a, s) => Math.max(a, interpolate(t, [s, s + 0.03, s + len], [0, 1, 0], clamp)), 0);

// ---------- Morning ----------

export const HookShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const push = smooth(prog(t, tl.word('s2p2-hook', 'जैसे धागा'), end));
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.15 + push * 0.6, 1.2 + push * 0.6]} origin="64% 52%" shake={2}>
      <Frame><Wrist mark={1} t={t} /></Frame>
    </Camera>
  );
};

// Part 1's last scare again: the painted face in the lens.
export const RecapShot: React.FC<ShotProps> = ({ t, start }) => {
  const frame = useCurrentFrame();
  const g = t - start < 0.3 ? 1 : 0.2 + Math.abs(noise2D('rg', t * 5, 0)) * 0.4;
  return (
    <AbsoluteFill style={{ filter: 'saturate(0.6)' }}>
      <Glitch intensity={g}>
        <Camera progress={0} zoom={[1, 1]} shake={8}>
          <Frame><AbhayRoomNV t={t} double={1} tilt={10} paint={1} rush={1} /></Frame>
        </Camera>
        <Frame><FootageUI t={t} t0={start} clock={[3, 12, 17]} frame={frame} /></Frame>
      </Glitch>
    </AbsoluteFill>
  );
};

// Both wrists, then both ankles (one tiny ghunghroo already on the thread).
export const WristsShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.0, 1.1]} shake={3}>
    <Frame>
      <rect width={1080} height={1920} fill="#1a100a" />
      <g transform="translate(0 -360)"><Wrist mark={1} t={t} /></g>
      <g transform="translate(1080 360) scale(-1 1)"><Wrist mark={1} t={t + 0.5} /></g>
    </Frame>
  </Camera>
);

export const AnklesShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.25]} origin="62% 56%" shake={3}>
      <Frame><Ankles t={t} marks={smooth(prog(t, start, start + 0.8))} bell={smooth(prog(t, k.rule3 - 0.4, k.rule3 + 0.2))} /></Frame>
    </Camera>
  );
};

export const SunShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.0, 1.15]} origin="65% 30%" shake={2}>
    <Frame><SunWindow t={t} /></Frame>
  </Camera>
);

// Running out through the courtyard. She sits by the fountain sewing; her red thread runs across
// the floor toward his door.
const SEAT: [number, number] = [700, 1470];
const CourtyardWithKesar: React.FC<{ t: number; seatS: number }> = ({ t, seatS }) => (
  <g>
    <Courtyard t={t} mood="morning" pigeons />
    <KesarSeated x={SEAT[0]} y={SEAT[1]} s={seatS} />
    <path d={`M ${SEAT[0] + KESAR_SEATED_HANDS[0] * seatS} ${SEAT[1] + KESAR_SEATED_HANDS[1] * seatS} C 560 1560 420 1700 380 1960`} stroke="#c4121b" strokeWidth={4} fill="none" />
  </g>
);

export const RunShot: React.FC<ShotProps> = ({ t, start, end }) => {
  const bob = Math.abs(Math.sin((t - start) * 9)) * 26;
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.25]} y={[bob, bob]} origin="50% 70%" shake={18}>
      <Frame><CourtyardWithKesar t={t} seatS={0.6} /></Frame>
    </Camera>
  );
};

export const NeedleShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.0, 1.15]} origin="45% 35%" shake={2}>
    <Frame><KesarNeedle t={t} pull={smooth(prog(t, start + 0.3, end))} /></Frame>
  </Camera>
);

export const SeatedShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.6, 1.9]} origin="62% 74%" shake={2}>
    <Frame><CourtyardWithKesar t={t} seatS={0.6} /></Frame>
  </Camera>
);

// "जाओ सा…" without even looking up.
export const KesarShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const s = tl.seg('s2p2-kesar');
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.15]} origin="50% 46%" shake={2}>
      <Frame>
        <rect width={1080} height={1920} fill="#2a1810" />
        <KesarFace cx={540} cy={900} s={1.75} t={t} id="k2" down={0.85} talk={t > s.start && t < s.end - 0.1 ? 1 : 0} smile={0.6} />
      </Frame>
    </Camera>
  );
};

// ---------- The lanes that always lead back ----------

// Whip-pans at every turn; each turn starts a new stretch of lane.
export const LanesShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  let seg = 0, whip = 0;
  k.turns.forEach((tt, i) => {
    const sd = i % 2 ? 1 : -1;
    if (t >= tt) seg = i + 1;
    if (t >= tt - 0.18 && t < tt) whip = interpolate(t, [tt - 0.18, tt], [0, sd * 1300]);
    else if (t >= tt && t < tt + 0.18) whip = interpolate(t, [tt, tt + 0.18], [-sd * 1300, 0]);
  });
  const segStart = seg === 0 ? start : k.turns[seg - 1];
  const bob = Math.sin((t - start) * 9) * 14;
  return (
    <Camera progress={0} zoom={[1.08, 1.08]} x={[whip, whip]} y={[bob, bob]} shake={8}>
      <Frame><JaipurLane t={t} walk={(t - segStart) * 1.8 + seg * 9} watchers={seg >= 2 ? 1 : 0} day /></Frame>
    </Camera>
  );
};

export const GateShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.0, 1.25]} origin="50% 75%" shake={4}>
    <Frame><HaveliFacade t={t} day /></Frame>
  </Camera>
);

// Second… third… fifth time: hard cuts back to the same gate, each a little closer, the jharokha eyes
// a little clearer.
export const GatesShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  const n = k.again.filter((a) => t >= a - 0.05).length;
  const g = flashAt(t, k.again, 0.25);
  return (
    <Glitch intensity={g}>
      <Camera progress={prog(t, start, end)} zoom={[1.1 + n * 0.18, 1.15 + n * 0.18]} origin={`${46 + n * 4}% 72%`} shake={6 + n * 3}>
        <Frame><HaveliFacade t={t} day eyes={0.3 * n} /></Frame>
      </Camera>
    </Glitch>
  );
};

export const ChaiShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.1]} origin="50% 55%" shake={3}>
      <Frame><ChaiStall t={t} cupDown={smooth(prog(t, k.cupDown, k.cupDown + 0.5))} talk={0} /></Frame>
    </Camera>
  );
};

export const ChaiCloseShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const s = tl.seg('s2p2-chai-2');
  return (
    <Camera progress={prog(t, start, end)} zoom={[2.0, 2.3]} origin="55% 44%" shake={2}>
      <Frame><ChaiStall t={t} cupDown={1} talk={t > s.start + 0.5 && t < s.end - 0.1 ? 0.5 : 0} /></Frame>
    </Camera>
  );
};

// "बीस साल से ख़ाली है": the haveli as it really is.
export const EmptyShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <AbsoluteFill style={{ filter: 'saturate(0.45)' }}>
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.12]} origin="50% 70%" shake={2}>
      <Frame><HaveliFacade t={t} day abandoned={1} /></Frame>
    </Camera>
  </AbsoluteFill>
);

// ---------- Sunny ----------

export const SunnyShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const s1 = tl.seg('s2p2-sunny-1');
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.06]} shake={2}>
      <Frame><SunnyCall t={t} talk={t > s1.start && t < s1.end ? 1 : 0} elapsed={134 + (t - start)} /></Frame>
    </Camera>
  );
};

// The upstairs clip he shared: every head turned after me; Munia's hook empty, circled in red.
export const ShareShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  return (
    <AbsoluteFill>
      <Camera progress={prog(t, start, end)} zoom={[1.0, 1.15]} origin="50% 56%" shake={3}>
        <Frame>
          <PuppetRoom t={t} torch={{ x: 540, y: 1000, r: 640 }} munia={false}
            turn={smooth(prog(t, k.heads, k.headsDone))} circle={smooth(prog(t, k.circle, k.circleDone))} />
        </Frame>
      </Camera>
      <Frame>
        <rect x={0} y={0} width={1080} height={200} fill="#000" opacity={0.55} />
        <text x={60} y={130} fontFamily="Consolas, monospace" fontSize={36} fill="#e8eef8">VID_0040.mp4 · Sunny ने भेजा</text>
        <defs><clipPath id="shBubble"><circle cx={930} cy={330} r={100} /></clipPath></defs>
        <g clipPath="url(#shBubble)">
          <rect x={830} y={230} width={200} height={200} fill="#14182a" />
          <ManFace cx={930} cy={350} s={0.42} t={t} id="sunnyBubble" pal="phone" curly headphones eyes="wide" />
        </g>
        <circle cx={930} cy={330} r={100} fill="none" stroke="#fff" strokeWidth={5} opacity={0.7} />
      </Frame>
    </AbsoluteFill>
  );
};

export const PaperShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  const z = 1 + smooth(prog(t, k.munia - 0.3, k.munia + 0.6)) * 0.9;
  return (
    <Camera progress={0} zoom={[z, z]} origin="30% 48%" shake={2}>
      <Frame><Newspaper t={t} green={smooth(prog(t, k.green, k.green + 0.8))} /></Frame>
    </Camera>
  );
};

export const BellsShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.2, 1.0]} shake={2}>
    <Frame><GhunghrooFloor t={t} /></Frame>
  </Camera>
);

// ---------- The second night ----------

export const PhoneShot: React.FC<ShotProps> = ({ t, start, end }) => (
  <Camera progress={prog(t, start, end)} zoom={[1.0, 1.08]} shake={3}>
    <Frame><Phone screen={interpolate(t, [start, start + 0.3], [0, 1], clamp)} time="12:40" day="बुधवार" /></Frame>
  </Camera>
);

// Shapes passing the jaali outside; he creeps closer as the song starts.
export const WindowShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  const pass = ((t - start) % 2.6) / 2.6;
  const push = smooth(prog(t, k.song, end));
  return (
    <Camera progress={0} zoom={[1.0 + push * 1.1, 1.0 + push * 1.1]} origin="50% 42%" shake={3}>
      <Frame><JaaliWindow t={t} pass={pass} /></Frame>
    </Camera>
  );
};

// Through the jaali: Kesar Bai's ghoomar, feet off the ground, threads up into the dark.
// The camera looks at her, then down at her feet, then follows the threads up.
export const GhoomarShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  const down = smooth(prog(t, k.feet - 0.2, k.feet + 0.8)) * (1 - smooth(prog(t, k.threadsUp - 0.3, k.threadsUp + 0.6)));
  const up = smooth(prog(t, k.threadsUp - 0.3, end));
  const y = down * -420 + up * 900;
  return (
    <AbsoluteFill>
      <Camera progress={0} zoom={[1.5, 1.5]} y={[y, y]} origin="50% 62%" shake={4}>
        <Frame>
          <Courtyard t={t} mood="night" />
          <rect width={1080} height={1920} fill="#0a1430" opacity={0.1} />
          <KesarDancer t={t} x={540} y={1180} s={0.62} lift={1} threads={1} />
        </Frame>
      </Camera>
      <Frame><JaaliMask id="ghJ" cell={210} bar={18} /></Frame>
    </AbsoluteFill>
  );
};

export const CrawlShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  const crawl = interpolate(t, [k.bend, k.hole, k.crawlEnd + 0.3], [0, 0.4, 1], clamp);
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.0, 1.2]} origin="55% 60%" shake={2}>
      <Frame><JaaliClose t={t} crawl={crawl} /></Frame>
    </Camera>
  );
};

// Her head turns to the jaali in three wooden jerks, then that laugh.
export const TurnShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  const steps = k.taks.reduce((a, s) => a + smooth(prog(t, s, s + 0.07)), 0);
  const tilt = -84 + steps * 28;
  const hee = flashAt(t, k.hee, 0.35);
  const kick = flashAt(t, k.taks, 0.2);
  return (
    <AbsoluteFill>
      <Camera progress={prog(t, start, end)} zoom={[1.0 + kick * 0.05, 1.12 + kick * 0.05]} origin="50% 48%" shake={2 + kick * 14 + hee * 8}>
        <Frame>
          <rect width={1080} height={1920} fill="#05060c" />
          <g transform={`rotate(${tilt} 540 900)`}>
            <KesarFace cx={540} cy={900} s={1.9} t={t} id="kTurn" talk={hee} smile={steps >= 3 ? 1 : 0.2} />
          </g>
          <rect width={1080} height={1920} fill="#0a1a40" opacity={0.38} />
        </Frame>
      </Camera>
      <Frame><JaaliMask id="tnJ" cell={250} bar={22} /></Frame>
    </AbsoluteFill>
  );
};

// ---------- In bed ----------

// Dark, a pillow, nothing. Then "भैया…" right at the ear and the camera turns to it.
export const BedShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  const look = smooth(prog(t, k.bhaiya + 0.3, end));
  return (
    <Camera progress={0} zoom={[1.2, 1.2]} x={[-look * 380, -look * 380]} shake={3}>
      <Frame>
        <rect width={1080} height={1920} fill="#04050a" />
        <ellipse cx={900} cy={1180} rx={420} ry={170} fill="#1a2238" />
        <path d="M 400 1400 C 700 1320 1100 1340 1500 1420 L 1500 1920 L 300 1920 Z" fill="#101626" />
        <path d="M 120 520 L 120 260 Q 260 140 400 260 L 400 520 Z" fill="#2a3456" opacity={0.6} />
      </Frame>
    </Camera>
  );
};

// ⚡ On the pillow, right next to him: Munia.
export const JumpShot: React.FC<ShotProps> = ({ t, start }) => {
  const a = t - start;
  const z = 1.6 - smooth(Math.min(1, a / 0.15)) * 0.35;
  return (
    <Glitch intensity={a < 0.3 ? 1 : 0}>
      <Camera progress={0} zoom={[z, z]} origin="50% 48%" shake={Math.max(4, 40 - a * 60)}>
        <Frame>
          <rect width={1080} height={1920} fill="#04050a" />
          <MuniaFace t={t} />
          <rect width={1080} height={1920} fill="#0a1a40" opacity={0.35} />
        </Frame>
      </Camera>
    </Glitch>
  );
};

// "मेरी डोर काट दो…": her strings jerk her head every so often; the kajal runs.
export const CryShot: React.FC<ShotProps> = ({ t, start, end }) => {
  const tugs = [start + 0.9, start + 2.2, start + 3.3];
  const tug = flashAt(t, tugs, 0.45);
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.25, 1.45]} origin="50% 46%" shake={3 + tug * 10}>
      <Frame>
        <rect width={1080} height={1920} fill="#04050a" />
        <MuniaFace t={t} tears={smooth(prog(t, start, end))} tug={tug} />
        <rect width={1080} height={1920} fill="#0a1a40" opacity={0.35} />
      </Frame>
    </Camera>
  );
};

// The bulb hums, flickers, dies. Then, up in the dark, the threads and the hand that holds them.
export const DarkShot: React.FC<ShotProps> = ({ t, tl, start }) => {
  const k = keyTimes(tl);
  if (t < k.bulbOff) {
    const f = t > k.bulbOff - 0.9 ? (noise2D('bf', t * 30, 0) > 0 ? 1 : 0.15) : 1;
    return (
      <Camera progress={0} zoom={[1.1, 1.1]} shake={2}>
        <Frame><BulbRoom on={f} /></Frame>
      </Camera>
    );
  }
  const reveal = Math.max(flashAt(t, k.syllables, 0.6) * 0.55, flashAt(t, [k.scream], 0.45));
  const threads = smooth(prog(t, k.syllables[0], k.syllables[2]));
  return (
    <Glitch intensity={t > k.scream && t < k.scream + 0.3 ? 1 : 0}>
      <Camera progress={prog(t, k.bulbOff, k.hands)} zoom={[1.0, 1.15]} origin="50% 10%" shake={3 + reveal * 10}>
        <Frame>
          <CeilingDark t={t} reveal={reveal} threads={threads} />
          {t > k.scream && <rect width={1080} height={1920} fill="#8a0000" opacity={Math.max(0, 0.35 - (t - k.scream) * 0.6)} />}
        </Frame>
      </Camera>
    </Glitch>
  );
};

// His fingers curl by themselves, then both hands rise, pulled from above.
export const HandsShot: React.FC<ShotProps> = ({ t, tl, start, end }) => {
  const k = keyTimes(tl);
  const curlRaw = prog(t, k.curl[0], k.curl[1]);
  const curl = Math.floor(curlRaw * 4) / 4 + smooth((curlRaw * 4) % 1) * 0.25 * (curlRaw < 1 ? 1 : 0);
  const raise = smooth(prog(t, k.raise, k.yank)) * 0.45 + smooth(prog(t, k.yank, k.yank + 0.35)) * 0.4;
  const yank = flashAt(t, [k.yank, k.karak], 0.4);
  return (
    <Camera progress={prog(t, start, end)} zoom={[1.05, 1.15]} shake={4 + yank * 30}>
      <Frame><HandsPOV t={t} curl={Math.min(1, curl)} raise={raise} threads={smooth(prog(t, start, k.curl[0] + 0.5))} /></Frame>
    </Camera>
  );
};

// ---------- CTA ----------

export const CtaShot: React.FC<ShotProps> = ({ t, start }) => (
  <AbsoluteFill style={{ background: '#000' }}>
    <AbsoluteFill style={{ opacity: interpolate(t, [start, start + 1.2], [0, 0.4], clamp) }}>
      <Frame>
        <rect width={1080} height={1920} fill="#04060e" />
        <KesarDancer t={t} x={540} y={1250} s={0.75} lift={1} threads={1} />
      </Frame>
    </AbsoluteFill>
  </AbsoluteFill>
);
