// "उतारा" (Story 5) as one YouTube video (16:9): the five reels played back to back, cut like the Story 1 full
// video so it never feels like parts: every part's recap, hook, title card and CTA/end card are left out. It opens on
// Part 1's cold open (hook + rule card), then the channel intro and one title card ("पूरी कहानी"), runs the story,
// keeps Part 5's closing line, and ends on a 16:9 end card (left column only; YouTube's end-screen elements go on
// the right).
//
// The reel itself is shown once, in a centre column (`Pillar`), over a dark cinematic side panel. (Landscape() from
// lib/yt draws its child twice for the blurred sides, which would double every voice and sound here, because each
// reel carries its own sound design.)
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { clamp, Grain } from '../../lib/effects';
import { FONT } from '../../lib/fonts';
import { ChannelName, END_COL, InstaLine, OUTLINE, SubscribeButton, YT, ytText as text } from '../../lib/yt';
import { makeTimeline, type TimelineData } from '../../lib/timeline';
import { ChannelIntro, INTRO_SECONDS } from '../ChannelIntro';
import s5p1 from '../../generated/S5P1.json';
import s5p2 from '../../generated/S5P2.json';
import s5p3 from '../../generated/S5P3.json';
import s5p4 from '../../generated/S5P4.json';
import s5p5 from '../../generated/S5P5.json';
import { S5Part1 } from '../../s5p1/Part1';
import { S5Part2 } from '../../s5p2/Part2';
import { S5Part3 } from '../../s5p3/Part3';
import { S5Part4 } from '../../s5p4/Part4';
import { S5Part5 } from '../../s5p5/Part5';

export const S5FULL_FPS = 30;
const GAP = 0.6; // black between parts
const TITLE = 3.6; // the one title card
const END = 14; // closing end card (YouTube end screen needs 5–20 s)

const P1 = makeTimeline(s5p1 as TimelineData), P2 = makeTimeline(s5p2 as TimelineData), P3 = makeTimeline(s5p3 as TimelineData);
const P4 = makeTimeline(s5p4 as TimelineData), P5 = makeTimeline(s5p5 as TimelineData);

// Reel stage shown at this scale in a centre column: 0.78 keeps the hook text (y≈400), the counter pills (y≈300) and
// the captions (y≈1250) in frame while giving a wide enough picture.
const SCALE = 0.78;
const FOCUS = 950;
const COL_W = 1080 * SCALE;
const TOP = Math.min(0, Math.max(YT.height - 1920 * SCALE, YT.height / 2 - FOCUS * SCALE));

const RED = '#E0242E';
const redGlow = `0 0 26px rgba(255,40,40,0.6), ${OUTLINE}`;

// The reel, once, in a feathered centre column over a dark side panel with the story name and chapter.
const Pillar: React.FC<{ children: React.ReactNode; chapter?: string }> = ({ children, chapter }) => (
  <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 55%, #1a110a 0%, #0a0705 45%, #030304 100%)' }}>
    <Grain opacity={0.06} />
    <div style={{ position: 'absolute', left: (YT.width - COL_W) / 2, top: 0, width: COL_W, height: YT.height, overflow: 'hidden', boxShadow: '0 0 120px 40px rgba(0,0,0,0.9)' }}>
      <div style={{ position: 'absolute', left: 0, top: TOP, width: 1080, height: 1920, transform: `scale(${SCALE})`, transformOrigin: '0 0', overflow: 'hidden' }}>
        {children}
      </div>
    </div>
    {/* Side panels: the story on the left, the chapter under it; the handle on the right. */}
    <div style={{ position: 'absolute', left: 0, width: (YT.width - COL_W) / 2, top: 420, textAlign: 'center', fontFamily: FONT.title, fontSize: 96, color: 'rgba(244,244,244,0.16)', textShadow: OUTLINE }}>उतारा</div>
    {chapter ? <div style={{ position: 'absolute', left: 0, width: (YT.width - COL_W) / 2, top: 560, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 34, color: 'rgba(255,90,90,0.38)', letterSpacing: 1 }}>{chapter}</div> : null}
    <div style={{ position: 'absolute', right: 0, width: (YT.width - COL_W) / 2, top: 500, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 30, color: 'rgba(255,255,255,0.22)' }}>@hauntedtoons.horror</div>
  </AbsoluteFill>
);

const TitleCard: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / S5FULL_FPS;
  const a = (d: number, len = 0.5) => interpolate(t, [d, d + len], [0, 1], clamp) * interpolate(t, [TITLE - 0.5, TITLE], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: '#030304' }}>
      <div style={{ ...text(250, '#f4f4f4', FONT.title), fontWeight: 400, top: 250, opacity: a(0.1), transform: `scale(${1 + (1 - a(0.1)) * 0.12})`, textShadow: `0 0 40px rgba(179,18,27,0.75), ${OUTLINE}` }}>उतारा</div>
      <div style={{ ...text(66, '#ff3b3b'), top: 590, opacity: a(0.7), textShadow: redGlow, letterSpacing: 4 }}>पूरी कहानी</div>
      <div style={{ ...text(40, '#cfd8e6'), top: 700, opacity: a(1.2) }}>🎧 हेडफ़ोन लगाकर देखें</div>
      <Html5Audio src={staticFile('soundeffect/impacts/sub-boom.wav')} volume={0.7} />
      <Html5Audio src={staticFile('sound/drones/low-drone-loop.wav')} volume={(f) => 0.18 * Math.min(1, f / 20) * Math.min(1, (TITLE * S5FULL_FPS - f) / 20)} />
    </AbsoluteFill>
  );
};

const EndCard: React.FC = () => {
  const frame = useCurrentFrame(), t = frame / S5FULL_FPS;
  const a = (d: number, len = 0.5) => interpolate(t, [d, d + len], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 30% 50%, #160c08 0%, #050304 70%)' }}>
      <div style={{ ...text(150, '#f4f4f4', FONT.title), ...END_COL, fontWeight: 400, top: 90, opacity: a(0.2) }}>उतारा</div>
      <div style={{ ...text(52, '#ff3b3b'), ...END_COL, top: 300, opacity: a(0.6), textShadow: redGlow, letterSpacing: 4 }}>— समाप्त —</div>
      <div style={{ ...text(44, '#cfd8e6'), ...END_COL, top: 400, opacity: a(1.1) }}>अगली कहानी…</div>
      <div style={{ ...text(92, RED, FONT.title), ...END_COL, fontWeight: 400, top: 455, opacity: a(1.4), textShadow: redGlow }}>चौथा कंधा</div>
      <ChannelName top={640} opacity={a(1.9)} />
      <SubscribeButton t={t} top={745} opacity={a(2.3)} />
      <InstaLine top={890} opacity={a(2.8)} />
      <Html5Audio src={staticFile('sound/drones/low-drone-loop.wav')} loop volume={(f) => 0.14 * Math.min(1, f / 30) * Math.min(1, (END * S5FULL_FPS - f) / 60)} />
    </AbsoluteFill>
  );
};

// Each piece plays a window [from, to) of its own timeline, in seconds.
type Piece = { C: React.FC; from: number; to: number; gap?: number; chapter?: string; label: string };
const reel = (Part: React.FC, chapter: string): React.FC => () => <Pillar chapter={chapter}><Part /></Pillar>;
const R1 = reel(S5Part1, 'अध्याय 1 · चौराहा');
const R2 = reel(S5Part2, 'अध्याय 2 · फेरे');
const R3 = reel(S5Part3, 'अध्याय 3 · गुड्डी');
const R4 = reel(S5Part4, 'अध्याय 4 · बुआ');
const R5 = reel(S5Part5, 'अध्याय 5 · सातवाँ फेरा');
const ColdOpen: React.FC = () => <Pillar><S5Part1 /></Pillar>;

export const PIECES: Piece[] = [
  { C: ColdOpen, from: 0, to: P1.seg('u1-maine').end + 0.3, label: 'शुरुआत' },                                  // hook + rule card
  { C: ChannelIntro, from: 0, to: INTRO_SECONDS, label: 'intro' },
  { C: TitleCard, from: 0, to: TITLE, label: 'title' },
  { C: R1, from: P1.seg('u1-shaadi').start - 0.3, to: P1.seg('u1-cta').start - 0.6, label: 'अध्याय 1 · चौराहा' },
  { C: R2, from: P2.seg('u2-haldi').start - 0.3, to: P2.seg('u2-cta').start - 0.6, gap: GAP, label: 'अध्याय 2 · फेरे' },
  { C: R3, from: P3.seg('u3-raatein').start - 0.3, to: P3.seg('u3-cta').start - 0.6, gap: GAP, label: 'अध्याय 3 · गुड्डी' },
  { C: R4, from: P4.seg('u4-sawaal').start - 0.5, to: P4.seg('u4-cta').start - 0.6, gap: GAP, label: 'अध्याय 4 · बुआ' },
  { C: R5, from: P5.seg('u5-hosh').start - 0.5, to: P5.seg('u5-cta').end + 0.5, gap: GAP, label: 'अध्याय 5 · सातवाँ फेरा' }, // keeps the closing line
  { C: EndCard, from: 0, to: END, gap: 0.4, label: 'end' },
];

const f = (s: number) => Math.round(s * S5FULL_FPS);
export const SCHEDULE = PIECES.reduce<{ at: number; p: Piece }[]>((acc, p) => {
  const prev = acc[acc.length - 1];
  const at = prev ? prev.at + f(prev.p.to) - f(prev.p.from) + f(p.gap ?? 0) : 0;
  return [...acc, { at, p }];
}, []);
const last = SCHEDULE[SCHEDULE.length - 1];
export const S5FULL_FRAMES = last.at + f(last.p.to) - f(last.p.from);

export const YtS5Full: React.FC = () => {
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
      <AbsoluteFill style={{ background: '#000', opacity: interpolate(frame, [S5FULL_FRAMES - S5FULL_FPS, S5FULL_FRAMES - 1], [0, 1], clamp) }} />
    </AbsoluteFill>
  );
};
