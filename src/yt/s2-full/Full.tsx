// "कठपुतली" (Story 2) as one YouTube video (16:9), cut like the Story 5 full video (src/yt/s5-full/Full.tsx) so it
// plays as one film, not five reels: Part 1's cold open (the camera footage), the channel intro and one title card
// ("पूरी कहानी"), then each part. Parts 2–5 keep their opening line (it carries the story on from the last cliffhanger)
// but drop their title card, "पिछले भाग में" recap, CTA and end card. Part 5 runs to its last line; a 16:9 end card
// closes (left column only; YouTube's end-screen elements go on the right).
//
// The reel is shown once, in a centre column (`Pillar`), over a dark side panel. (Landscape() from lib/yt draws its
// child twice for the blurred sides, which would double every voice and sound.)
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { clamp, Grain } from '../../lib/effects';
import { FONT } from '../../lib/fonts';
import { ChannelName, END_COL, InstaLine, OUTLINE, SubscribeButton, YT, ytText as text } from '../../lib/yt';
import { makeTimeline, type TimelineData } from '../../lib/timeline';
import { ChannelIntro, INTRO_SECONDS } from '../ChannelIntro';
import s2p1 from '../../generated/S2P1.json';
import s2p2 from '../../generated/S2P2.json';
import s2p3 from '../../generated/S2P3.json';
import s2p4 from '../../generated/S2P4.json';
import s2p5 from '../../generated/S2P5.json';
import { S2Part1 } from '../../s2p1/Part1';
import { S2Part2 } from '../../s2p2/Part2';
import { S2Part3 } from '../../s2p3/Part3';
import { S2Part4 } from '../../s2p4/Part4';
import { S2Part5 } from '../../s2p5/Part5';

export const S2FULL_FPS = 30;
const GAP = 0.6; // black between parts
const CUT = 0.35; // black between a part's opening line and the rest of it (where its title card and recap were)
const TITLE = 3.6;
const END = 14;

const P1 = makeTimeline(s2p1 as TimelineData), P2 = makeTimeline(s2p2 as TimelineData), P3 = makeTimeline(s2p3 as TimelineData);
const P4 = makeTimeline(s2p4 as TimelineData), P5 = makeTimeline(s2p5 as TimelineData);

// Story 2's captions sit as low as y≈1620 and as high as y≈300, so the column shows reel y≈260–1720.
const SCALE = 0.74;
const FOCUS = 990;
const COL_W = 1080 * SCALE;
const TOP = Math.min(0, Math.max(YT.height - 1920 * SCALE, YT.height / 2 - FOCUS * SCALE));

const RED = '#E0242E';
const redGlow = `0 0 26px rgba(255,40,40,0.6), ${OUTLINE}`;

const Pillar: React.FC<{ children: React.ReactNode; chapter?: string }> = ({ children, chapter }) => (
  <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 55%, #1a110a 0%, #0a0705 45%, #030304 100%)' }}>
    <Grain opacity={0.06} />
    <div style={{ position: 'absolute', left: (YT.width - COL_W) / 2, top: 0, width: COL_W, height: YT.height, overflow: 'hidden', boxShadow: '0 0 120px 40px rgba(0,0,0,0.9)' }}>
      <div style={{ position: 'absolute', left: 0, top: TOP, width: 1080, height: 1920, transform: `scale(${SCALE})`, transformOrigin: '0 0', overflow: 'hidden' }}>
        {children}
      </div>
    </div>
    <div style={{ position: 'absolute', left: 0, width: (YT.width - COL_W) / 2, top: 420, textAlign: 'center', fontFamily: FONT.title, fontSize: 92, color: 'rgba(244,244,244,0.16)', textShadow: OUTLINE }}>कठपुतली</div>
    {chapter ? <div style={{ position: 'absolute', left: 0, width: (YT.width - COL_W) / 2, top: 560, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 34, color: 'rgba(255,90,90,0.38)', letterSpacing: 1 }}>{chapter}</div> : null}
    <div style={{ position: 'absolute', right: 0, width: (YT.width - COL_W) / 2, top: 500, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 30, color: 'rgba(255,255,255,0.22)' }}>@hauntedtoons.horror</div>
  </AbsoluteFill>
);

const TitleCard: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / S2FULL_FPS;
  const a = (d: number, len = 0.5) => interpolate(t, [d, d + len], [0, 1], clamp) * interpolate(t, [TITLE - 0.5, TITLE], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: '#030304' }}>
      <div style={{ ...text(230, '#f4f4f4', FONT.title), fontWeight: 400, top: 260, opacity: a(0.1), transform: `scale(${1 + (1 - a(0.1)) * 0.12})`, textShadow: `0 0 40px rgba(179,18,27,0.75), ${OUTLINE}` }}>कठपुतली</div>
      <div style={{ ...text(66, '#ff3b3b'), top: 590, opacity: a(0.7), textShadow: redGlow, letterSpacing: 4 }}>पूरी कहानी</div>
      <div style={{ ...text(40, '#cfd8e6'), top: 700, opacity: a(1.2) }}>🎧 हेडफ़ोन लगाकर देखें</div>
      <Html5Audio src={staticFile('soundeffect/impacts/sub-boom.wav')} volume={0.7} />
      <Html5Audio src={staticFile('sound/drones/low-drone-loop.wav')} volume={(f) => 0.18 * Math.min(1, f / 20) * Math.min(1, (TITLE * S2FULL_FPS - f) / 20)} />
    </AbsoluteFill>
  );
};

const EndCard: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / S2FULL_FPS;
  const a = (d: number, len = 0.5) => interpolate(t, [d, d + len], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 30% 50%, #160c08 0%, #050304 70%)' }}>
      <div style={{ ...text(140, '#f4f4f4', FONT.title), ...END_COL, fontWeight: 400, top: 90, opacity: a(0.2) }}>कठपुतली</div>
      <div style={{ ...text(52, '#ff3b3b'), ...END_COL, top: 300, opacity: a(0.6), textShadow: redGlow, letterSpacing: 4 }}>— समाप्त —</div>
      <div style={{ ...text(44, '#cfd8e6'), ...END_COL, top: 400, opacity: a(1.1) }}>अगली कहानी…</div>
      <div style={{ ...text(92, RED, FONT.title), ...END_COL, fontWeight: 400, top: 455, opacity: a(1.4), textShadow: redGlow }}>तेरह दिन</div>
      <ChannelName top={640} opacity={a(1.9)} />
      <SubscribeButton t={t} top={745} opacity={a(2.3)} />
      <InstaLine top={890} opacity={a(2.8)} />
      <Html5Audio src={staticFile('sound/drones/low-drone-loop.wav')} loop volume={(f) => 0.14 * Math.min(1, f / 30) * Math.min(1, (END * S2FULL_FPS - f) / 60)} />
    </AbsoluteFill>
  );
};

type Piece = { C: React.FC; from: number; to: number; gap?: number; label: string };
const reel = (Part: React.FC, chapter?: string): React.FC => () => <Pillar chapter={chapter}><Part /></Pillar>;
const CH = ['अध्याय 1 · पधारो सा', 'अध्याय 2 · डोर', 'अध्याय 3 · सात घुँघरू', 'अध्याय 4 · कारख़ाना', 'अध्याय 5 · सूत्रधार'];
const ColdOpen = reel(S2Part1);
const R1 = reel(S2Part1, CH[0]), R2 = reel(S2Part2, CH[1]), R3 = reel(S2Part3, CH[2]), R4 = reel(S2Part4, CH[3]), R5 = reel(S2Part5, CH[4]);

export const PIECES: Piece[] = [
  { C: ColdOpen, from: 0, to: P1.seg('s2p1-cold-2').end + 0.6, label: 'शुरुआत' }, // the camera footage
  { C: ChannelIntro, from: 0, to: INTRO_SECONDS, label: 'intro' },
  { C: TitleCard, from: 0, to: TITLE, label: 'title' },
  { C: R1, from: P1.seg('s2p1-intro-1').start - 0.6, to: P1.seg('s2p1-cliff-2').end + 0.7, label: CH[0] },
  { C: R2, from: 0, to: P2.seg('s2p2-hook').end + 0.3, gap: GAP, label: CH[1] },
  { C: R2, from: P2.seg('s2p2-marks').start - 0.3, to: P2.seg('s2p2-hands').end + 0.95, gap: CUT, label: `${CH[1]} ·` },
  { C: R3, from: 0, to: P3.seg('s2p3-hook').end + 0.3, gap: GAP, label: CH[2] },
  { C: R3, from: P3.seg('s2p3-dance-1').start - 0.4, to: P3.seg('s2p3-putla').end + 2.7, gap: CUT, label: `${CH[2]} ·` },
  { C: R4, from: 0, to: P4.seg('s2p4-hook').end + 0.3, gap: GAP, label: CH[3] },
  { C: R4, from: P4.seg('s2p4-rub').start - 0.4, to: P4.seg('s2p4-sutradhar').end + 2.5, gap: CUT, label: `${CH[3]} ·` },
  { C: R5, from: 0, to: P5.seg('s2p5-hook').end + 0.3, gap: GAP, label: CH[4] },
  { C: R5, from: P5.seg('s2p5-whistle').start - 0.3, to: P5.seg('s2p5-final').end + 1.25, gap: CUT, label: `${CH[4]} ·` }, // keeps the last line
  { C: EndCard, from: 0, to: END, gap: 0.4, label: 'end' },
];

const f = (s: number) => Math.round(s * S2FULL_FPS);
export const SCHEDULE = PIECES.reduce<{ at: number; p: Piece }[]>((acc, p) => {
  const prev = acc[acc.length - 1];
  const at = prev ? prev.at + f(prev.p.to) - f(prev.p.from) + f(p.gap ?? 0) : 0;
  return [...acc, { at, p }];
}, []);
const last = SCHEDULE[SCHEDULE.length - 1];
export const S2FULL_FRAMES = last.at + f(last.p.to) - f(last.p.from);

export const YtS2Full: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {SCHEDULE.map(({ at, p }, i) => (
        <Sequence key={i} from={at} durationInFrames={f(p.to) - f(p.from)} name={`${i} ${p.label}`}>
          <Sequence from={-f(p.from)}>
            <p.C />
          </Sequence>
        </Sequence>
      ))}
      <AbsoluteFill style={{ background: '#000', opacity: interpolate(frame, [S2FULL_FRAMES - S2FULL_FPS, S2FULL_FRAMES - 1], [0, 1], clamp) }} />
    </AbsoluteFill>
  );
};
