// YouTube (16:9) trailer for Story 1 "जवाब मत देना". Cut entirely from the five parts: each clip plays a window of a part's
// own timeline (its shot, its voice lines, a few of its hits), between black title cards. Nothing from Part 5's twist.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import s1p1 from '../../generated/S1P1.json';
import s1p2 from '../../generated/S1P2.json';
import s1p3 from '../../generated/S1P3.json';
import s1p4 from '../../generated/S1P4.json';
import s1p5 from '../../generated/S1P5.json';
import { makeTimeline, type Timeline, type TimelineData } from '../../lib/timeline';
import { clamp, ColorFlash, Flicker, Grain, Vignette } from '../../lib/effects';
import { FONT } from '../../lib/fonts';
import type { ShotProps } from '../../lib/shot-utils';
import { Landscape, OUTLINE, SubscribeButton, YtCaptions, ytText as text } from '../../lib/yt';
import { BehindShot, DoorCallShot, DoorOpenShot, FlashbackShot, HookShot } from '../../s1p1/shots';
import { CassetteShot, CliffMaaShot, MaaDoorShot } from '../../s1p2/shots';
import { DuskMaaShot, WellDownShot, WellNameShot } from '../../s1p3/shots';
import { CliffShot as WellCallShot, JumpShot } from '../../s1p4/shots';

export const TRAILER_FPS = 30;

const P1 = makeTimeline(s1p1 as TimelineData);
const P2 = makeTimeline(s1p2 as TimelineData);
const P3 = makeTimeline(s1p3 as TimelineData);
const P4 = makeTimeline(s1p4 as TimelineData);
const P5 = makeTimeline(s1p5 as TimelineData);

type Hit = { src: string; at: number; vol: number };   // `at` in the part's own time
type Flash = { at: number; color?: string; peak: number };
type Clip = {
  kind: 'clip'; tl: Timeline; C: React.FC<ShotProps>; scenes: string[]; from: number; to: number; focus: number;
  hits?: Hit[]; flashes?: Flash[];
};
type Card = { kind: 'card'; dur: number; lines: React.ReactNode };

const RED = { color: '#E0242E', textShadow: `0 0 30px rgba(224,36,46,0.7), ${OUTLINE}` };

// Clip windows are picked so every voice line inside them plays whole (times from src/generated/S1P*.json).
const CUTS: (Clip | Card)[] = [
  // Cold open: Maa's voice from far away.
  { kind: 'clip', tl: P1, C: HookShot, scenes: ['hook'], from: 0, to: 1.88, focus: 1250 },
  { kind: 'card', dur: 2.6, lines: <>नानी का एक नियम था…</> },
  { kind: 'clip', tl: P1, C: FlashbackShot, scenes: ['niyam'], from: 28.7, to: 38.9, focus: 1250 },
  { kind: 'clip', tl: P1, C: DoorCallShot, scenes: ['call2', 'call3'], from: 95.2, to: 101.8, focus: 1067 },
  {
    kind: 'clip', tl: P1, C: DoorOpenShot, scenes: ['doorOpen'], from: 107.9, to: 110.3, focus: 1056,
    hits: [{ src: 'soundeffect/foley/scary-wooden-door-opening.mp3', at: 108.1, vol: 0.75 }],
  },
  { kind: 'clip', tl: P1, C: BehindShot, scenes: ['behind'], from: 116.6, to: 126.0, focus: 1300 },
  { kind: 'card', dur: 2.8, lines: <>और उसने… <span style={RED}>तीसरी पुकार</span> का जवाब दे दिया।</> },
  { kind: 'clip', tl: P2, C: CassetteShot, scenes: ['cassette'], from: 95.0, to: 101.8, focus: 1018 },
  {
    kind: 'clip', tl: P2, C: MaaDoorShot, scenes: ['maaDoor', 'cliff'], from: 154.4, to: 159.5, focus: 1180,
    hits: [{ src: 'soundeffect/impacts/glitchy-suspense-hit.mp3', at: 154.56, vol: 0.5 }],
    flashes: [{ at: 154.56, color: '#ffffff', peak: 0.15 }],
  },
  {
    kind: 'clip', tl: P2, C: CliffMaaShot, scenes: ['cliffMaa'], from: 159.7, to: 166.4, focus: 900,
    flashes: [{ at: 164.23, peak: 0.4 }],
  },
  { kind: 'card', dur: 3.0, lines: <>तीन रातें… एक कुआँ…<br /><span style={RED}>और एक नाम।</span></> },
  { kind: 'clip', tl: P3, C: WellNameShot, scenes: ['wellName'], from: 50.9, to: 55.6, focus: 1250 },
  {
    kind: 'clip', tl: P3, C: WellDownShot, scenes: ['wellDown'], from: 69.4, to: 72.4, focus: 960,
    hits: [
      { src: 'soundeffect/foley/water-splash.mp3', at: 70.68, vol: 1 },
      { src: 'soundeffect/impacts/horror-impact.mp3', at: 70.65, vol: 0.8 },
      { src: 'soundeffect/impacts/sub-boom.wav', at: 70.65, vol: 0.6 },
    ],
    flashes: [{ at: 70.63, color: '#ffffff', peak: 0.4 }],
  },
  { kind: 'clip', tl: P3, C: DuskMaaShot, scenes: ['duskMaa'], from: 125.35, to: 131.3, focus: 900 },
  {
    kind: 'clip', tl: P4, C: JumpShot, scenes: ['jump'], from: 124.3, to: 127.0, focus: 902,
    hits: [
      { src: 'soundeffect/impacts/door-bang.wav', at: 125.38, vol: 1 },
      { src: 'soundeffect/human/monster-scream.mp3', at: 125.38, vol: 0.45 },
      { src: 'soundeffect/human/creature-scream.mp3', at: 125.4, vol: 0.25 },
      { src: 'soundeffect/impacts/sub-boom.wav', at: 125.38, vol: 0.8 },
      { src: 'soundeffect/glitch/glitch-static.mp3', at: 125.4, vol: 0.45 },
    ],
    flashes: [{ at: 125.38, color: '#ffffff', peak: 0.5 }],
  },
  { kind: 'clip', tl: P4, C: WellCallShot, scenes: ['cliff'], from: 139.7, to: 145.4, focus: 960 },
];

// Lay the cuts end to end; the title card follows.
const SCHEDULE = CUTS.reduce<{ at: number; cut: Clip | Card }[]>((acc, cut) => {
  const prev = acc[acc.length - 1];
  const at = prev ? prev.at + (prev.cut.kind === 'clip' ? prev.cut.to - prev.cut.from : prev.cut.dur) : 0;
  return [...acc, { at, cut }];
}, []);
const last = SCHEDULE[SCHEDULE.length - 1];
const TITLE = last.at + (last.cut.kind === 'clip' ? last.cut.to - last.cut.from : last.cut.dur);
const WELL_AT = SCHEDULE.find((s) => s.cut.kind === 'clip' && s.cut.C === WellNameShot)!.at;

// Over the title: the series' last whisper (Part 5), then Maa's far call one more time (Part 1's loop).
const WHISPER = { tl: P5, from: P5.seg('p5-final-whisper').start - 0.8, to: P5.seg('p5-final-whisper-b').end + 0.2 };
const WHISPER_AT = TITLE + 0.3;
const LOOP = P1.seg('s10-loop-call');
const LOOP_AT = WHISPER_AT + (WHISPER.to - WHISPER.from) + 2.2;
const END = LOOP_AT + 4.5;

export const TRAILER_FRAMES = Math.ceil(END * TRAILER_FPS);

// Part time → trailer time for a clip that starts at `at`.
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
          <Voices tl={cut.tl} from={cut.from} to={cut.to} at={at} />
          {cut.hits?.map((h) => <Cue key={h.src + h.at} src={h.src} at={toTrailer(at, cut.from, h.at)} vol={h.vol} />)}
        </React.Fragment>
      ) : (
        // Each black card lands on a boom.
        <React.Fragment key={i}>
          <Cue src="soundeffect/impacts/sub-boom.wav" at={at} vol={0.7} />
          <Cue src="soundeffect/impacts/cinematic-whoosh-deep-impact.mp3" at={at} vol={0.35} />
        </React.Fragment>
      ),
    )}
    <Voices tl={WHISPER.tl} from={WHISPER.from} to={WHISPER.to} at={WHISPER_AT} />
    <Voices tl={P1} from={LOOP.start} to={LOOP.end + 0.5} at={LOOP_AT} />

    {/* Beds */}
    <Cue src="sound/ambience/dark-room-tone.mp3" at={0} until={TITLE} vol={0.14} fadeOut={0.5} loop />
    <Cue src="sound/drones/low-drone-loop.wav" at={0} until={END} vol={0.28} fadeIn={1} fadeOut={2} loop />
    <Cue src="sound/drones/creepy-organ-drone.mp3" at={WELL_AT} until={TITLE} vol={0.16} fadeIn={2} fadeOut={0.3} />

    {/* Into the title */}
    <Cue src="soundeffect/risers/reverse-riser.wav" at={TITLE - 4} until={TITLE} vol={0.4} />
    <Cue src="soundeffect/impacts/sub-boom.wav" at={TITLE} vol={0.9} />
    <Cue src="soundeffect/impacts/cinematic-whoosh-deep-impact.mp3" at={TITLE} vol={0.5} />
    <Cue src="soundeffect/glitch/glitch-static.mp3" at={TITLE + 0.03} vol={0.25} />
  </>
);

// ---------- Picture ----------

const CardView: React.FC<{ t: number; at: number; card: Card }> = ({ t, at, card }) => {
  const op = interpolate(t, [at, at + 0.25, at + card.dur - 0.3, at + card.dur], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <div style={{ ...text(84), top: 400, opacity: op }}>{card.lines}</div>
    </AbsoluteFill>
  );
};

const ClipView: React.FC<{ t: number; at: number; clip: Clip }> = ({ t, at, clip }) => {
  const pt = clip.from + (t - at);
  const dur = clip.to - clip.from;
  const start = clip.tl.scene(clip.scenes[0]).start, end = clip.tl.scene(clip.scenes[clip.scenes.length - 1]).end;
  const op = Math.min(interpolate(t, [at, at + 0.12], [0, 1], clamp), interpolate(t, [at + dur - 0.12, at + dur], [1, 0], clamp));
  const C = clip.C;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill style={{ opacity: op }}>
        <Flicker amount={0.05}>
          <Landscape focus={clip.focus}><C t={pt} tl={clip.tl} start={start} end={end} /></Landscape>
        </Flicker>
      </AbsoluteFill>
      {clip.flashes?.map((f) => <ColorFlash key={f.at} t={pt} at={f.at} color={f.color} peak={f.peak} dur={0.3} />)}
      {/* only lines that are actually heard in this window */}
      <YtCaptions t={pt} tl={clip.tl} hidden={clip.tl.segments.filter((s) => s.start < clip.from || s.start >= clip.to).map((s) => s.id)} />
    </AbsoluteFill>
  );
};

const TitleView: React.FC<{ t: number }> = ({ t }) => {
  const frame = useCurrentFrame();
  const k = t - TITLE;
  const a = (d: number, len = 0.5) => interpolate(k, [d, d + len], [0, 1], clamp);
  const g = k < 0.35 ? (random(`tg${frame}`) - 0.5) * 30 : 0;
  const wt = WHISPER.from + (t - WHISPER_AT);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <div style={{ ...text(190, '#f3efe6', FONT.title), top: 250, fontWeight: 400, opacity: a(0, 0.15), textShadow: `${g}px 0 0 rgba(224,36,46,0.9), ${-g}px 0 0 rgba(60,200,255,0.6), 0 0 40px rgba(179,18,27,0.8)` }}>
        जवाब मत देना
      </div>
      <div style={{ ...text(52, '#c9c2b5'), top: 520, fontWeight: 400, letterSpacing: 4, opacity: a(WHISPER.to - WHISPER.from + 0.6) }}>
        5 भाग · पूरी कहानी अब YouTube पर
      </div>
      <SubscribeButton t={t} top={640} opacity={a(WHISPER.to - WHISPER.from + 1.2)} left={0} width={1920} />
      {t < LOOP_AT && <YtCaptions t={wt} tl={WHISPER.tl} hidden={WHISPER.tl.segments.filter((s) => !s.id.startsWith('p5-final-whisper')).map((s) => s.id)} />}
    </AbsoluteFill>
  );
};

export const YtS1Trailer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const cur = [...SCHEDULE].reverse().find((s) => t >= s.at);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {t >= TITLE ? (
        <TitleView t={t} />
      ) : cur && cur.cut.kind === 'clip' ? (
        <ClipView t={t} at={cur.at} clip={cur.cut} />
      ) : cur && cur.cut.kind === 'card' ? (
        <CardView t={t} at={cur.at} card={cur.cut} />
      ) : null}
      <Vignette />
      <Grain />
      <ColorFlash t={t} at={TITLE} peak={0.35} dur={0.4} />
      <SoundDesign />
    </AbsoluteFill>
  );
};
