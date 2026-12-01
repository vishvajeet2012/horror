// "जवाब मत देना" as one YouTube video: the five YouTube parts played back to back, cut so it never feels like parts —
// every part's hook, title card, "पिछले भाग में…" recap and end card/CTA are left out. It opens on Part 1's cold open,
// then the channel intro, then the one title card ("पूरी कहानी"), and closes on Part 5's "समाप्त" end card — held
// HOLD seconds over a quiet drone — and a post-credit scene (./PostCredit) ending on the theory card, where YouTube's
// end-screen elements go. Each part already fades in and out of black at its shot edges; a short black gap sits
// between parts.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { clamp } from '../../lib/effects';
import s1p1 from '../../generated/S1P1.json';
import s1p2 from '../../generated/S1P2.json';
import s1p3 from '../../generated/S1P3.json';
import s1p4 from '../../generated/S1P4.json';
import s1p5 from '../../generated/S1P5.json';
import { makeTimeline, type TimelineData } from '../../lib/timeline';
import { YtFill } from '../../lib/yt';
import { ChannelIntro, INTRO_SECONDS } from '../ChannelIntro';
import { PostCredit, POSTCREDIT_SECONDS } from './PostCredit';
import { YtPart1 } from '../s1p1/Part1';
import { YtPart2 } from '../s1p2/Part2';
import { YtPart3 } from '../s1p3/Part3';
import { YtPart4 } from '../s1p4/Part4';
import { YtPart5 } from '../s1p5/Part5';
import { YT6_WINDOWS, YtPart6 } from '../s1p6/Part6';
import { FONT } from '../../lib/fonts';
import { END_COL, ChannelName, OUTLINE, SubscribeButton, ytText } from '../../lib/yt';

export const FULL_FPS = 30;
const GAP = 0.6;
const HOLD = 6;

const P1 = makeTimeline(s1p1 as TimelineData), P2 = makeTimeline(s1p2 as TimelineData), P3 = makeTimeline(s1p3 as TimelineData);
const P4 = makeTimeline(s1p4 as TimelineData), P5 = makeTimeline(s1p5 as TimelineData);

const Part1Full: React.FC = () => <YtPart1 full />;
const Part5Full: React.FC = () => <YtPart5 full />;

const CARD_SECONDS = 12;
// Closing card after Part 6 (left column only; YouTube's end-screen elements go on the right).
const Chapter2Card: React.FC = () => {
  const t = useCurrentFrame() / FULL_FPS;
  const a = (d: number) => interpolate(t, [d, d + 0.6], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <div style={{ ...ytText(120, '#f3efe6', FONT.title), ...END_COL, top: 170, fontWeight: 400, opacity: a(0.3), textShadow: `0 0 40px rgba(179,18,27,0.8), ${OUTLINE}` }}>जवाब मत देना</div>
      <div style={{ ...ytText(64, '#E0242E'), ...END_COL, top: 330, opacity: a(0.9) }}>चैप्टर 2: बरसी… जारी है</div>
      <div style={{ ...ytText(44, '#cfc8bb'), ...END_COL, top: 440, opacity: a(1.5) }}>माँ की आवाज़… किसे बुलाएगी?</div>
      <ChannelName top={540} opacity={a(2.0)} />
      <SubscribeButton t={t} top={640} opacity={a(2.2)} />
    </AbsoluteFill>
  );
};

// Windows of each part's own timeline, in seconds. Parts 2–5 start at the first scene after their recap.
type Piece = { C: React.FC; from: number; to: number; gap?: number };
const PARTS_1_5: Piece[] = [
  { C: Part1Full, from: 0, to: P1.scene('gaon').start },                       // cold open: the hook
  { C: ChannelIntro, from: 0, to: INTRO_SECONDS },
  { C: Part1Full, from: P1.scene('gaon').start, to: P1.scene('cta').start },   // title "पूरी कहानी", then Part 1
  { C: YtPart2, from: P2.scene('corner').start, to: P2.scene('cta').start, gap: GAP },
  { C: YtPart3, from: P3.scene('pal').start, to: P3.scene('cta').start, gap: GAP },
  { C: YtPart4, from: P4.scene('pal').start, to: P4.scene('cta').start, gap: GAP },
  { C: Part5Full, from: P5.scene('run').start, to: P5.duration + HOLD, gap: GAP }, // the end card, held
  { C: PostCredit, from: 0, to: POSTCREDIT_SECONDS },
];
// Chapter 2 'बरसी', Part 6: the hook, then from Nani's last tape to the carved name (no recap/title/CTA/end card).
const PART_6: Piece[] = [
  { C: YtPart6, from: YT6_WINDOWS[0][0], to: YT6_WINDOWS[0][1], gap: GAP },
  { C: YtPart6, from: YT6_WINDOWS[1][0], to: YT6_WINDOWS[1][1] },
  { C: Chapter2Card, from: 0, to: CARD_SECONDS },
];

const f = (s: number) => Math.round(s * FULL_FPS);
const plan = (pieces: Piece[]) => {
  const schedule = pieces.reduce<{ at: number; p: Piece }[]>((acc, p) => {
    const prev = acc[acc.length - 1];
    const at = prev ? prev.at + f(prev.p.to) - f(prev.p.from) + f(p.gap ?? 0) : 0;
    return [...acc, { at, p }];
  }, []);
  const last = schedule[schedule.length - 1];
  const p5 = schedule.find((x) => x.p.C === Part5Full)!;
  return { schedule, frames: last.at + f(last.p.to) - f(last.p.from), holdAt: p5.at + f(P5.duration) - f(p5.p.from) };
};
// YTS1Full is Parts 1–5 only; YTS1FullCh2 carries on into Chapter 2's Part 6.
const FULL = plan(PARTS_1_5), FULL_CH2 = plan([...PARTS_1_5, ...PART_6]);
export const FULL_FRAMES = FULL.frames;
export const FULL_CH2_FRAMES = FULL_CH2.frames;

export const YtS1Full: React.FC<{ chapter2?: boolean }> = ({ chapter2 = false }) => {
  const frame = useCurrentFrame();
  const { schedule: SCHEDULE, frames: FRAMES, holdAt: HOLD_AT } = chapter2 ? FULL_CH2 : FULL;
  return (
    <YtFill>
    <AbsoluteFill style={{ background: '#000' }}>
      {SCHEDULE.map(({ at, p }, i) => (
        <Sequence key={i} from={at} durationInFrames={f(p.to) - f(p.from)} name={`piece ${i}`}>
          <Sequence from={-f(p.from)}>
            <p.C />
          </Sequence>
        </Sequence>
      ))}
      <Sequence from={HOLD_AT} durationInFrames={f(HOLD)} layout="none" name="hold bed">
        <Html5Audio src={staticFile('sound/drones/low-drone-loop.wav')} loop volume={(fr) => 0.14 * Math.min(1, fr / FULL_FPS / 1.5) * Math.min(1, (HOLD - fr / FULL_FPS) / 2.5)} />
      </Sequence>
      <AbsoluteFill style={{ background: '#000', opacity: interpolate(frame, [FRAMES - FULL_FPS, FRAMES - 1], [0, 1], clamp) }} />
    </AbsoluteFill>
    </YtFill>
  );
};
