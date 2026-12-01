// "चौथा कंधा" (Story 6) as one full-screen 16:9 YouTube video (1920x1080 @ 60 fps): Part 1's cold open (hook + rule),
// the channel intro and one title card ("पूरी कहानी"), then each part framed edge-to-edge with <YtFill> + <Landscape>.
// Parts 2–6 keep their own hook line (it carries on from the last cliffhanger) and drop the recap, title card,
// spoken CTA and individual end cards; Part 6 closes into the 16:9 YouTube end card.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { clamp } from '../../lib/effects';
import { FONT } from '../../lib/fonts';
import { ChannelName, END_COL, InstaLine, OUTLINE, SubscribeButton, YtFill, ytText as text } from '../../lib/yt';
import { K as K1 } from '../../s6p1/Part1';
import { K as K2 } from '../../s6p2/Part2';
import { K as K3, tl as P3 } from '../../s6p3/Part3';
import { K as K4 } from '../../s6p4/Part4';
import { K as K5, tl as P5 } from '../../s6p5/Part5';
import { K as K6, tl as P6 } from '../../s6p6/Part6';
import { ChannelIntro, INTRO_SECONDS } from '../ChannelIntro';
import { YtS6Part1 } from '../s6p1/Part1';
import { YtS6Part2 } from '../s6p2/Part2';
import { YtS6Part3 } from '../s6p3/Part3';
import { YtS6Part4 } from '../s6p4/Part4';
import { YtS6Part5 } from '../s6p5/Part5';
import { YtS6Part6 } from '../s6p6/Part6';

export const S6FULL_FPS = 60;
const GAP = 0.6; // black between parts
const CUT = 0.35; // black where a part's title card was (between its hook line and its first scene)
const TITLE = 3.6; // the one title card
const END = 14; // closing end card (YouTube end screen needs 5–20 s)

const RED = '#E0242E';
const redGlow = `0 0 26px rgba(255,40,40,0.6), ${OUTLINE}`;

const TitleCard: React.FC = () => {
  const t = useCurrentFrame() / S6FULL_FPS;
  const a = (d: number, len = 0.5) => interpolate(t, [d, d + len], [0, 1], clamp) * interpolate(t, [TITLE - 0.5, TITLE], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: '#030304' }}>
      <div style={{ ...text(230, '#f4f4f4', FONT.title), fontWeight: 400, top: 250, opacity: a(0.1), transform: `scale(${1 + (1 - a(0.1)) * 0.12})`, textShadow: `0 0 40px rgba(179,18,27,0.75), ${OUTLINE}` }}>चौथा कंधा</div>
      <div style={{ ...text(66, '#ff3b3b'), top: 590, opacity: a(0.7), textShadow: redGlow, letterSpacing: 4 }}>पूरी कहानी</div>
      <div style={{ ...text(40, '#cfd8e6'), top: 700, opacity: a(1.2) }}>🎧 हेडफ़ोन लगाकर देखें</div>
      <Html5Audio src={staticFile('soundeffect/impacts/sub-boom.wav')} volume={0.7} />
      <Html5Audio src={staticFile('sound/drones/low-drone-loop.wav')} volume={(f) => 0.18 * Math.min(1, f / 40) * Math.min(1, (TITLE * S6FULL_FPS - f) / 40)} />
    </AbsoluteFill>
  );
};

const EndCard: React.FC = () => {
  const t = useCurrentFrame() / S6FULL_FPS;
  const a = (d: number, len = 0.5) => interpolate(t, [d, d + len], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 30% 50%, #160c08 0%, #050304 70%)' }}>
      <div style={{ ...text(140, '#f4f4f4', FONT.title), ...END_COL, fontWeight: 400, top: 80, opacity: a(0.2) }}>चौथा कंधा</div>
      <div style={{ ...text(52, '#ff3b3b'), ...END_COL, top: 290, opacity: a(0.6), textShadow: redGlow, letterSpacing: 4 }}>— समाप्त —</div>
      <div style={{ ...text(44, '#cfd8e6'), ...END_COL, top: 385, opacity: a(1.1) }}>अगली कहानी…</div>
      <div style={{ ...text(92, RED, FONT.title), ...END_COL, fontWeight: 400, top: 440, opacity: a(1.4), textShadow: redGlow }}>बरसी</div>
      <div style={{ ...text(36, '#cfc8bb'), ...END_COL, top: 570, opacity: a(1.6) }}>जवाब मत देना · चैप्टर 2</div>
      <ChannelName top={650} opacity={a(1.9)} />
      <SubscribeButton t={t} top={755} opacity={a(2.3)} />
      <InstaLine top={900} opacity={a(2.8)} />
      <Html5Audio src={staticFile('sound/drones/low-drone-loop.wav')} loop volume={(f) => 0.14 * Math.min(1, f / 60) * Math.min(1, (END * S6FULL_FPS - f) / 120)} />
    </AbsoluteFill>
  );
};

type Piece = { C: React.FC; from: number; to: number; gap?: number; label: string };
const CH = ['पहली रात', 'दूसरी रात', 'तीसरी रात', 'चौथी रात', 'पाँचवीं रात', 'भोर तक'];
const ColdOpen: React.FC = () => <YtS6Part1 />;
const R1: React.FC = () => <YtS6Part1 />;
const R2: React.FC = () => <YtS6Part2 />;
const R3: React.FC = () => <YtS6Part3 />;
const R4: React.FC = () => <YtS6Part4 />;
const R5: React.FC = () => <YtS6Part5 />;
const R6: React.FC = () => <YtS6Part6 />;

export const PIECES: Piece[] = [
  { C: ColdOpen, from: 0, to: K1.title, label: 'शुरुआत' }, // hook + the rule
  { C: ChannelIntro, from: 0, to: INTRO_SECONDS, label: 'intro' },
  { C: TitleCard, from: 0, to: TITLE, label: 'title' },
  { C: R1, from: K1.gali - 0.4, to: K1.end, label: CH[0] },
  { C: R2, from: K2.recapEnd, to: K2.title, gap: GAP, label: CH[1] },
  { C: R2, from: K2.bhor, to: K2.end, gap: CUT, label: `${CH[1]} ·` },
  { C: R3, from: P3.seg('s6p3-recap').end + 0.2, to: K3.title, gap: GAP, label: CH[2] },
  { C: R3, from: K3.dawn, to: K3.end, gap: CUT, label: `${CH[2]} ·` },
  { C: R4, from: K4.hookCut, to: K4.title, gap: GAP, label: CH[3] },
  { C: R4, from: K4.dawn, to: K4.end, gap: CUT, label: `${CH[3]} ·` },
  { C: R5, from: P5.seg('s6p5-recap').end + 0.3, to: K5.title, gap: GAP, label: CH[4] },
  { C: R5, from: K5.bhor, to: K5.end, gap: CUT, label: `${CH[4]} ·` },
  { C: R6, from: P6.seg('s6p6-recap').end + 0.25, to: K6.title, gap: GAP, label: CH[5] },
  { C: R6, from: K6.daav, to: K6.end, gap: CUT, label: `${CH[5]} ·` }, // keeps the last line (the hukum)
  { C: EndCard, from: 0, to: END, gap: 0.4, label: 'end' },
];

const f = (s: number) => Math.round(s * S6FULL_FPS);
export const SCHEDULE = PIECES.reduce<{ at: number; p: Piece }[]>((acc, p) => {
  const prev = acc[acc.length - 1];
  const at = prev ? prev.at + f(prev.p.to) - f(prev.p.from) + f(p.gap ?? 0) : 0;
  return [...acc, { at, p }];
}, []);
const last = SCHEDULE[SCHEDULE.length - 1];
export const S6FULL_FRAMES = last.at + f(last.p.to) - f(last.p.from);

export const YtS6Full: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <YtFill>
      <AbsoluteFill style={{ background: '#000' }}>
        {SCHEDULE.map(({ at, p }, i) => (
          <Sequence key={i} from={at} durationInFrames={f(p.to) - f(p.from)} name={`${i} ${p.label}`}>
            <Sequence from={-f(p.from)}>
              <p.C />
            </Sequence>
          </Sequence>
        ))}
        <AbsoluteFill style={{ background: '#000', opacity: interpolate(frame, [S6FULL_FRAMES - S6FULL_FPS, S6FULL_FRAMES - 1], [0, 1], clamp) }} />
      </AbsoluteFill>
    </YtFill>
  );
};
