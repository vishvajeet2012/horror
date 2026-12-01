// YouTube (16:9) trailer for Story 4 "सुरंग 33". Cut entirely from the five parts: each clip plays a window of a part's
// own timeline (its picture via the YouTube part's exported Shot/focusAt, its voice lines, a few of its hits), between
// black title cards. Nothing from Part 5's twist (who stays in the tunnel).
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import s4p1 from '../../generated/S4P1.json';
import s4p2 from '../../generated/S4P2.json';
import s4p3 from '../../generated/S4P3.json';
import s4p4 from '../../generated/S4P4.json';
import s4p5 from '../../generated/S4P5.json';
import { makeTimeline, type Timeline, type TimelineData } from '../../lib/timeline';
import { Camera, clamp, ColorFlash, Grain, Vignette } from '../../lib/effects';
import { FONT } from '../../lib/fonts';
import { RED } from '../../lib/sr-p1';
import { Landscape, OUTLINE, SubscribeButton, YtCaptions, ytText as text } from '../../lib/yt';
import { focusAt as focus1, Shot as Shot1 } from '../s4p1/Part1';
import { focusAt as focus2, Shot as Shot2 } from '../s4p2/Part2';
import { focusAt as focus3, Shot as Shot3 } from '../s4p3/Part3';
import { focusAt as focus4, Shot as Shot4 } from '../s4p4/Part4';

export const TRAILER4_FPS = 30;

const P1 = makeTimeline(s4p1 as TimelineData);
const P2 = makeTimeline(s4p2 as TimelineData);
const P3 = makeTimeline(s4p3 as TimelineData);
const P4 = makeTimeline(s4p4 as TimelineData);
const P5 = makeTimeline(s4p5 as TimelineData);

// A part's picture: its Shot (time-cascade) plus where to centre it in 16:9.
type Framing = number | { focus: number; scale?: number };
type Part = { tl: Timeline; Shot: React.FC<{ t: number }>; focusAt: (t: number) => Framing };
const PART = {
  1: { tl: P1, Shot: Shot1, focusAt: focus1 },
  2: { tl: P2, Shot: Shot2, focusAt: focus2 },
  3: { tl: P3, Shot: Shot3, focusAt: focus3 },
  4: { tl: P4, Shot: Shot4, focusAt: focus4 },
} satisfies Record<number, Part>;

type Hit = { src: string; at: number; vol: number; until?: number; fadeOut?: number };   // `at` in the part's own time
type Flash = { at: number; color?: string; peak: number };
type Clip = { kind: 'clip'; part: Part; from: number; to: number; hits?: Hit[]; flashes?: Flash[] };
type Card = { kind: 'card'; dur: number; lines: React.ReactNode };

const RED_TEXT = { color: RED, textShadow: `0 0 24px rgba(255,40,40,0.6), ${OUTLINE}` };
const s1 = P1.seg, s4 = P4.seg;
const lightsOff = P1.word('s4p1-ghusi', 'बत्ती') + 0.25;
const grip = P1.word('s4p1-pakda', 'पकड़');
const knocks = [0.3, 0.75, 1.2].map((d) => s4('s4p4-bhoolrahi').end + 0.6 + d);
const jump4 = s4('s4p4-paas').start - 0.12, black4 = s4('s4p4-paas').end + 0.35;

// Clip windows are picked so every voice line inside them plays whole (times from src/generated/S4P*.json).
const CUTS: (Clip | Card)[] = [
  // Cold open in the tunnel's dark: her voice, the hook, "दिशु बदल गई".
  { kind: 'clip', part: PART[1], from: 0.3, to: s1('s4p1-badal').end + 0.27 },
  // The old gangman's rule.
  { kind: 'clip', part: PART[1], from: s1('s4p1-niyam').start - 0.25, to: s1('s4p1-movie').start - 0.25 },
  // Tunnel 33: the lights die, her voice from the right…
  {
    kind: 'clip', part: PART[1], from: s1('s4p1-ghusi').start - 0.2, to: s1('s4p1-daayin').start - 0.1,
    hits: [{ src: 'soundeffect/glitch/power-cut.wav', at: lightsOff, vol: 0.8 }],
  },
  // …he takes the left hand. Ice cold.
  {
    kind: 'clip', part: PART[1], from: s1('s4p1-pakda').start - 0.25, to: s1('s4p1-bahar').start - 0.4,
    hits: [
      { src: 'soundeffect/impacts/glass-hit-suspense.mp3', at: grip + 0.1, vol: 0.5 },
      { src: 'soundeffect/foley/frost-crackle.wav', at: s1('s4p1-thanda').start, vol: 0.55 },
    ],
  },
  { kind: 'card', dur: 2.6, lines: <>जो सुरंग से बाहर आई…<br /><span style={RED_TEXT}>वो दिशु नहीं थी।</span></> },
  { kind: 'clip', part: PART[2], from: P2.seg('s4p2-parchhai').start - 0.25, to: P2.seg('s4p2-333').start - 1.0 },
  { kind: 'clip', part: PART[2], from: P2.seg('s4p2-paanch').start - 0.3, to: P2.seg('s4p2-battery').start - 0.05 },
  { kind: 'card', dur: 2.2, lines: <span style={{ ...RED_TEXT, fontFamily: FONT.title, fontWeight: 400, fontSize: 130 }}>पाँच रातें।</span> },
  { kind: 'clip', part: PART[3], from: P3.seg('s4p3-ek').start - 0.25, to: P3.seg('s4p3-kaise').start - 1.1 },
  // Knocks on a second-floor window.
  {
    kind: 'clip', part: PART[4], from: knocks[0] - 0.35, to: s4('s4p4-tay').start - 3.0,
    hits: knocks.map((at) => ({ src: 'soundeffect/foley/wood-hit.mp3', at, vol: 0.75 })),
  },
  // A hundred steps into the tunnel, the torch dies, ⚡ "अपवर्ग!"
  {
    kind: 'clip', part: PART[4], from: s4('s4p4-sau').start - 0.25, to: black4 + 0.1,
    hits: [
      { src: 'soundeffect/human/whispers.mp3', at: s4('s4p4-dark1').start, until: s4('s4p4-door').start - 0.5, fadeOut: 0.3, vol: 0.25 },
      { src: 'soundeffect/impacts/hard-horror-hit.mp3', at: jump4, until: black4 + 0.1, fadeOut: 0.2, vol: 1 },
      { src: 'soundeffect/impacts/sub-boom.wav', at: jump4, vol: 0.95 },
      { src: 'soundeffect/human/creature-scream.mp3', at: jump4 + 0.05, until: black4, fadeOut: 0.15, vol: 0.45 },
    ],
    flashes: [{ at: jump4, color: RED, peak: 0.65 }],
  },
];

const lengthOf = (c: Clip | Card) => (c.kind === 'clip' ? c.to - c.from : c.dur);

// Lay the cuts end to end; the title card follows.
const SCHEDULE = CUTS.reduce<{ at: number; cut: Clip | Card }[]>((acc, cut) => {
  const prev = acc[acc.length - 1];
  return [...acc, { at: prev ? prev.at + lengthOf(prev.cut) : 0, cut }];
}, []);
const last = SCHEDULE[SCHEDULE.length - 1];
const TITLE = last.at + lengthOf(last.cut);

// Over the title: the series' warning (Part 5, without the line after it), then her voice asking for his hand (Part 2's reel).
const WARN = { tl: P5, from: P5.seg('s4p5-agar').start - 0.2, to: P5.seg('s4p5-main').start - 0.1 };
const WARN_AT = TITLE + 0.8;
const STING = P2.seg('s4p2-reelvoice');
const STING_AT = WARN_AT + (WARN.to - WARN.from) + 1.6;
const END = STING_AT + (STING.fileDuration) + 2.0;

export const TRAILER4_FRAMES = Math.ceil(END * TRAILER4_FPS);

const toTrailer = (at: number, from: number, partT: number) => at + (partT - from);

// ---------- Sound ----------

const Cue: React.FC<{ src: string; at: number; until?: number; vol?: number; fadeIn?: number; fadeOut?: number; loop?: boolean }> = ({
  src, at, until, vol = 1, fadeIn = 0, fadeOut = 0, loop,
}) => {
  const { fps } = useVideoConfig();
  const dur = until !== undefined ? Math.max(1, Math.round((until - at) * fps)) : undefined;
  const volume = (f: number) => {
    const local = f / fps, tAbs = at + local;
    let v = vol;
    if (fadeIn > 0) v *= Math.min(1, local / fadeIn);
    if (fadeOut > 0 && until !== undefined) v *= Math.min(1, Math.max(0, (until - tAbs) / fadeOut));
    return Math.max(0, Math.min(1, v));
  };
  return (
    <Sequence from={Math.round(at * fps)} durationInFrames={dur} layout="none" name={src.split('/').pop()}>
      <Html5Audio src={staticFile(src)} volume={volume} loop={loop} />
    </Sequence>
  );
};

// Every voice line of `tl` that starts inside [from, to), placed at trailer time. A reverb tail that runs past the
// window's end fades out over its last 0.25s instead of clicking off.
const Voices: React.FC<{ tl: Timeline; from: number; to: number; at: number }> = ({ tl, from, to, at }) => {
  const { fps } = useVideoConfig();
  return (
    <>
      {tl.segments.filter((s) => s.start >= from && s.start < to).map((s) => {
        const len = Math.min(s.fileDuration, to - s.start), cut = s.fileDuration > len;
        return (
          <Sequence key={s.id} from={Math.round(toTrailer(at, from, s.start) * fps)} durationInFrames={Math.ceil(len * fps)} layout="none" name={s.id}>
            <Html5Audio src={staticFile(s.file)} volume={(f) => (cut ? Math.max(0, Math.min(1, (len - f / fps) / 0.25)) : 1)} />
          </Sequence>
        );
      })}
    </>
  );
};

const SoundDesign: React.FC = () => (
  <>
    {SCHEDULE.map(({ at, cut }, i) =>
      cut.kind === 'clip' ? (
        <React.Fragment key={i}>
          <Voices tl={cut.part.tl} from={cut.from} to={cut.to} at={at} />
          {cut.hits?.map((h) => (
            <Cue key={h.src + h.at} src={h.src} at={toTrailer(at, cut.from, h.at)} until={h.until === undefined ? undefined : toTrailer(at, cut.from, h.until)} fadeOut={h.fadeOut} vol={h.vol} />
          ))}
        </React.Fragment>
      ) : (
        // Each black card lands on a boom.
        <React.Fragment key={i}>
          <Cue src="soundeffect/impacts/sub-boom.wav" at={at} vol={0.7} />
          <Cue src="soundeffect/impacts/cinematic-whoosh-deep-impact.mp3" at={at} vol={0.35} />
        </React.Fragment>
      ),
    )}
    <Voices tl={WARN.tl} from={WARN.from} to={WARN.to} at={WARN_AT} />
    <Voices tl={P2} from={STING.start} to={STING.start + STING.fileDuration} at={STING_AT} />

    {/* Beds: the train in the tunnel under everything, a drone that swells toward the title. */}
    <Cue src="soundeffect/foley/toy-train-tunnel.wav" at={0} until={TITLE} vol={0.18} fadeIn={0.5} fadeOut={0.4} loop />
    <Cue src="sound/drones/low-drone-loop.wav" at={0} until={END} vol={0.26} fadeIn={1} fadeOut={2} loop />
    <Cue src="sound/drones/suspense-mystery-bass.mp3" at={SCHEDULE.find((s) => s.cut.kind === 'card')!.at} until={TITLE} vol={0.18} fadeIn={2} fadeOut={0.3} />

    {/* Into the title: HauntedToons sting, the horn echoing off the hills. */}
    <Cue src="soundeffect/risers/reverse-riser.wav" at={TITLE - 1.1} vol={0.35} />
    <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={TITLE} vol={0.6} />
    <Cue src="soundeffect/impacts/sub-boom.wav" at={TITLE} vol={0.55} />
    <Cue src="soundeffect/foley/train-horn-hills.wav" at={TITLE + 0.5} vol={0.4} />
  </>
);

// ---------- Picture ----------

const framing = (f: Framing) => (typeof f === 'number' ? { focus: f } : f);

const CardView: React.FC<{ t: number; at: number; card: Card }> = ({ t, at, card }) => {
  const op = interpolate(t, [at, at + 0.25, at + card.dur - 0.3, at + card.dur], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <div style={{ ...text(84), top: 380, opacity: op }}>{card.lines}</div>
    </AbsoluteFill>
  );
};

const ClipView: React.FC<{ t: number; at: number; clip: Clip }> = ({ t, at, clip }) => {
  const pt = clip.from + (t - at);
  const dur = clip.to - clip.from;
  const op = Math.min(interpolate(t, [at, at + 0.12], [0, 1], clamp), interpolate(t, [at + dur - 0.12, at + dur], [1, 0], clamp));
  const { Shot, tl } = clip.part;
  const { focus, scale } = framing(clip.part.focusAt(pt));
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <AbsoluteFill style={{ opacity: op }}>
        <Landscape focus={focus} scale={scale}>
          <Camera progress={0} zoom={[1.03, 1.03]} shake={3}>
            <AbsoluteFill>
              <svg width={1080} height={1920} viewBox="0 0 1080 1920"><Shot t={pt} /></svg>
            </AbsoluteFill>
          </Camera>
        </Landscape>
      </AbsoluteFill>
      {clip.flashes?.map((f) => <ColorFlash key={f.at} t={pt} at={f.at} color={f.color} peak={f.peak} dur={0.45} />)}
      {/* only lines that are actually heard in this window */}
      <YtCaptions t={pt} tl={tl} hidden={tl.segments.filter((s) => s.start < clip.from || s.start >= clip.to).map((s) => s.id)} />
    </AbsoluteFill>
  );
};

const TitleView: React.FC<{ t: number }> = ({ t }) => {
  const k = t - TITLE;
  const a = (d: number, len = 0.35) => interpolate(k, [d, d + len], [0, 1], clamp);
  const wt = WARN.from + (t - WARN_AT);
  const afterWarn = WARN.to - WARN.from + 0.8;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <div style={{ ...text(44, '#cfd8e6'), top: 170, opacity: a(0), letterSpacing: 2 }}>HauntedToons प्रस्तुत करता है</div>
      <div style={{ ...text(200, '#f4f4f4', FONT.title), top: 250, fontWeight: 400, opacity: a(0.4), transform: `scale(${1 + (1 - a(0.4)) * 0.15})` }}>सुरंग 33</div>
      <div style={{ ...text(52, '#cfd8e6'), top: 540, opacity: a(afterWarn), letterSpacing: 3 }}>5 भाग · पूरी कहानी अब YouTube पर</div>
      <SubscribeButton t={t} top={650} opacity={a(afterWarn + 0.6)} left={0} width={1920} />
      {t < STING_AT && <YtCaptions t={wt} tl={WARN.tl} hidden={WARN.tl.segments.filter((s) => s.id !== 's4p5-agar').map((s) => s.id)} />}
    </AbsoluteFill>
  );
};

// HauntedToons watermark, on every frame.
const Brand: React.FC = () => (
  <div style={{ position: 'absolute', top: 40, right: 48, fontFamily: FONT.caption, fontWeight: 800, fontSize: 28, color: '#ffffff', opacity: 0.55, textShadow: OUTLINE, letterSpacing: 1 }}>
    <span style={{ color: '#ff4a4a' }}>◉</span> @hauntedtoons.horror
  </div>
);

export const YtS4Trailer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const cur = [...SCHEDULE].reverse().find((s) => t >= s.at);
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      {t >= TITLE ? (
        <TitleView t={t} />
      ) : cur && cur.cut.kind === 'clip' ? (
        <ClipView t={t} at={cur.at} clip={cur.cut} />
      ) : cur && cur.cut.kind === 'card' ? (
        <CardView t={t} at={cur.at} card={cur.cut} />
      ) : null}
      <ColorFlash t={t} at={TITLE} color={RED} peak={0.4} dur={0.35} />
      <Vignette strength={0.85} />
      <Grain opacity={0.08} />
      <Brand />
      <SoundDesign />
    </AbsoluteFill>
  );
};
