// कठपुतली — भाग 1/5 "पधारो सा". Cold open on CAM 2 footage, back three days to the haveli, the three
// rules, the dance upstairs, ⚡ the fourth breath, the footprints, and ⚡ the footage again.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S2P1.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import {
  BedShot, CeilingShot, ColdShot, CtaShot, EyesShot, FootageShot, HaveliShot, JumpShot, KadeShot, KesarShot, keyTimes,
  LaneShot, LaptopShot, MorningShot, MuniaFaceShot, MuniaShot, OldCamShot, ClipShot, PhoneShot, PuppetsShot, PutlaShot,
  Rule1Shot, Rule2Shot, Rule3Shot, RunShot, StairsShot, WristShot, type ShotProps,
} from './shots';

const tl = makeTimeline(tlData as TimelineData);
const K = keyTimes(tl);
const END = tl.duration;

const Black: React.FC<ShotProps> = () => <AbsoluteFill style={{ background: '#000' }} />;
const TOP = 300, LOW = 1480;
const SHOTS: { C: React.FC<ShotProps>; from: number; to: number; fadeIn?: number; fadeOut?: number; captionTop?: number; vignette?: number }[] = [
  { C: ColdShot, from: 0, to: K.title, fadeIn: 0, fadeOut: 0, captionTop: LOW },
  { C: Black, from: K.title, to: K.lane, fadeIn: 0, fadeOut: 0 },
  { C: LaneShot, from: K.lane, to: K.haveli, fadeIn: 0.6, captionTop: LOW, vignette: 0.55 },
  { C: HaveliShot, from: K.haveli, to: K.kade, captionTop: TOP, vignette: 0.7 },
  { C: KadeShot, from: K.kade, to: K.eyes, fadeIn: 0.15, captionTop: TOP },
  { C: EyesShot, from: K.eyes, to: K.kesar, fadeIn: 0.1, captionTop: LOW },
  { C: KesarShot, from: K.kesar, to: K.rule1, captionTop: LOW },
  { C: Rule1Shot, from: K.rule1, to: K.rule2, captionTop: LOW },
  { C: Rule2Shot, from: K.rule2, to: K.rule3, captionTop: LOW },
  { C: Rule3Shot, from: K.rule3, to: K.oldcam, captionTop: LOW },
  { C: OldCamShot, from: K.oldcam, to: K.clip, captionTop: TOP },
  { C: ClipShot, from: K.clip, to: K.clipEnd, fadeIn: 0, fadeOut: 0, captionTop: LOW },
  { C: Black, from: K.clipEnd, to: K.phone, fadeIn: 0, fadeOut: 0 },
  { C: PhoneShot, from: K.phone, to: K.ceiling, captionTop: LOW },
  { C: CeilingShot, from: K.ceiling, to: K.stairs, captionTop: LOW },
  { C: StairsShot, from: K.stairs, to: K.puppets, captionTop: LOW },
  { C: PuppetsShot, from: K.puppets, to: K.munia, fadeIn: 0.1, captionTop: LOW },
  { C: MuniaShot, from: K.munia, to: K.muniaFace, captionTop: LOW },
  { C: MuniaFaceShot, from: K.muniaFace, to: K.jump, fadeOut: 0, captionTop: LOW },
  { C: JumpShot, from: K.jump, to: K.run, fadeIn: 0, fadeOut: 0 },
  { C: RunShot, from: K.run, to: K.morning, fadeIn: 0, captionTop: LOW },
  { C: MorningShot, from: K.morning, to: K.bed, fadeIn: 0.8, captionTop: TOP, vignette: 0.6 },
  { C: BedShot, from: K.bed, to: K.laptop, captionTop: 1640, vignette: 0.7 },
  { C: LaptopShot, from: K.laptop, to: K.full, fadeOut: 0, captionTop: LOW },
  { C: FootageShot, from: K.full, to: K.putla, fadeIn: 0, fadeOut: 0, captionTop: LOW },
  { C: PutlaShot, from: K.putla, to: K.wrist, fadeIn: 0, fadeOut: 0, captionTop: LOW },
  { C: WristShot, from: K.wrist, to: K.cut, fadeIn: 0, fadeOut: 0, captionTop: TOP },
  { C: Black, from: K.cut, to: K.cta, fadeIn: 0, fadeOut: 0 },
  { C: CtaShot, from: K.cta, to: END + 1, fadeIn: 0, fadeOut: 0, captionTop: 1360 },
];

// ---------- Sound ----------

const duck = (t: number) => {
  let d = 1;
  for (const s of tl.segments) d = Math.min(d, interpolate(t, [s.start - 0.15, s.start, s.end, s.end + 0.3], [1, 0.45, 0.45, 1], clamp));
  return d;
};
// Silences that make things land: before the cold-open chhan, before "चार", after the jump, before
// "पधारो सा…", and at the final cut.
const hush = (t: number) =>
  Math.min(
    interpolate(t, [tl.seg('s2p1-cold-2').end - 0.1, tl.seg('s2p1-cold-2').end + 0.1, K.title, K.title + 0.3], [1, 0.05, 0.05, 1], clamp),
    interpolate(t, [K.breaths[2] + 0.3, K.breaths[2] + 0.7, K.jump + 1.15, K.run + 0.6], [1, 0.04, 0.04, 1], clamp),
    interpolate(t, [tl.seg('s2p1-cliff-1').end + 0.1, tl.seg('s2p1-cliff-1').end + 0.4, K.putla, K.putla + 0.6], [1, 0.08, 0.08, 1], clamp),
    interpolate(t, [K.cut - 0.05, K.cut, K.cta + 0.4, K.cta + 2.0], [1, 0.02, 0.02, 1], clamp),
  );

const Cue: React.FC<{
  src: string; at: number; until?: number; vol?: number; fadeIn?: number; fadeOut?: number; loop?: boolean;
  volAt?: (tAbs: number) => number; bed?: boolean;
}> = ({ src, at, until, vol = 1, fadeIn = 0, fadeOut = 0, loop, volAt, bed }) => {
  const { fps } = useVideoConfig();
  const dur = until !== undefined ? Math.max(1, Math.round((until - at) * fps)) : undefined;
  const volume = (f: number) => {
    const local = f / fps, tAbs = at + local;
    let v = volAt ? volAt(tAbs) : vol;
    if (bed) v *= duck(tAbs) * hush(tAbs);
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

const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  const r2 = tl.seg('s2p1-rule-2'), c1 = tl.seg('s2p1-cliff-1');
  return (
    <>
      {tl.segments.map((s) => (
        <Sequence key={s.id} from={Math.round(s.start * fps)} durationInFrames={Math.ceil(s.fileDuration * fps) + 3} layout="none" name={s.id}>
          <Html5Audio src={staticFile(s.file)} />
        </Sequence>
      ))}

      {/* Cold open: camera hiss, me breathing asleep; the breathing stops when the other one is there. */}
      <Cue bed src="soundeffect/glitch/tape-hiss.wav" at={0} until={K.coldCut} vol={0.12} loop />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={0} until={K.coldCut} vol={0.3} loop />
      <Cue src="soundeffect/human/sleep-breathing.mp3" at={0.2} until={K.who} vol={0.3} fadeOut={0.05} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={K.who} vol={0.35} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.who} vol={0.45} />
      <Cue bed src="soundeffect/human/creepy-heavy-breathing.mp3" at={K.who + 0.3} until={K.coldCut} vol={0.25} />
      <Cue src="soundeffect/foley/ghunghroo-chhan.wav" at={K.coldCut} vol={0.85} />
      <Cue src="soundeffect/foley/wood-tak.wav" at={K.title} vol={0.9} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.title} vol={0.9} />
      <Cue src="soundeffect/impacts/cinematic-whoosh-deep-impact.mp3" at={K.title} vol={0.45} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={K.title + 0.03} vol={0.3} />

      {/* Jaipur at dusk → the haveli. */}
      <Cue bed src="sound/ambience/city-night.mp3" at={K.lane} until={K.haveli + 0.6} vol={0.6} fadeIn={0.6} fadeOut={0.6} />
      <Cue src="soundeffect/foley/walking-on-stones.mp3" at={K.lane} until={K.haveli} vol={0.25} fadeOut={0.3} />
      <Cue src="soundeffect/foley/temple-bell.wav" at={K.lane + 0.8} vol={0.22} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.lane} until={K.oldcam} loop
        volAt={(t) => interpolate(t, [K.lane, K.haveli, K.kesar, K.rule3], [0.12, 0.2, 0.3, 0.35], clamp)} />
      <Cue bed src="sound/ambience/scary-wind.mp3" at={K.haveli} until={K.kesar} vol={0.15} fadeIn={0.8} fadeOut={0.5} />
      <Cue src="soundeffect/foley/peacock-call.mp3" at={K.haveli + 1.0} vol={0.3} />
      <Cue src="soundeffect/foley/scary-wooden-door-opening.mp3" at={K.doorOpen} vol={0.7} />
      <Cue src="soundeffect/foley/ghunghroo-chhan-2.wav" at={K.kade + 0.1} vol={0.3} />
      <Cue src="soundeffect/human/single-heartbeat.mp3" at={K.eyes} vol={0.6} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={K.eyes} vol={0.25} />

      {/* Kesar Bai and her rules: lantern, a still room. */}
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={K.kesar} until={K.oldcam} vol={0.3} fadeIn={0.5} fadeOut={0.5} />
      <Cue bed src="soundeffect/foley/diya-flame-flutter.wav" at={K.kesar} until={K.oldcam} vol={0.25} loop />
      {[K.rule1, K.rule2, K.rule3].map((r) => <Cue key={r} src="soundeffect/impacts/sub-boom.wav" at={r + 0.2} vol={0.35} />)}
      <Cue src="soundeffect/foley/ghunghroo-chhan-2.wav" at={tl.word('s2p1-rule-1', 'घुँघरू') + 0.5} vol={0.18} />
      <Cue src="soundeffect/foley/ghunghroo-chhan.wav" at={tl.word('s2p1-rule-1', 'घुँघरू') + 1.3} vol={0.15} />
      <Cue src="soundeffect/foley/wood-tak.wav" at={r2.end + 0.1} vol={0.5} />
      <Cue src="soundeffect/foley/thread-pull.wav" at={tl.word('s2p1-rule-3', 'लाल')} vol={0.3} />

      {/* The previous tenant's camera. */}
      <Cue bed src="sound/ambience/soft-wind-interior.mp3" at={K.oldcam} until={K.clip} vol={0.2} fadeIn={0.5} />
      <Cue src="soundeffect/glitch/rec-beep.wav" at={K.camScreen + 0.3} vol={0.5} />
      <Cue src="soundeffect/glitch/signal-interference.mp3" at={K.clip} vol={0.35} />
      <Cue src="soundeffect/glitch/tape-hiss.wav" at={K.clip} until={K.clipEnd} vol={0.15} loop />
      <Cue src="soundeffect/foley/creaky-wood.mp3" at={tl.word('s2p1-cam-2', 'मत')} vol={0.3} />
      <Cue src="soundeffect/foley/ghunghroo-chhan.wav" at={K.clipEnd - 0.25} vol={0.9} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={K.clipEnd} until={K.clipEnd + 0.3} vol={0.5} />

      {/* 12:40. Someone dancing upstairs; on the stairs it gets clearer; it stops dead when the door opens. */}
      <Cue bed src="sound/ambience/night-crickets-loop.mp3" at={K.phone} until={K.stairs} vol={0.25} fadeIn={0.5} fadeOut={0.5} />
      <Cue src="sound/ambience/ghunghroo-dance-above.wav" at={K.dance} until={K.stairs + 0.4} vol={0.8} fadeOut={0.4} loop />
      <Cue src="sound/ambience/ghunghroo-dance.wav" at={K.stairs} until={K.doorUp + 0.35} loop
        volAt={(t) => interpolate(t, [K.stairs, K.doorUp], [0.15, 0.6], clamp)} />
      <Cue src="soundeffect/foley/wooden-floorboard-creak.mp3" at={K.stairs + 0.2} vol={0.4} />
      <Cue src="soundeffect/foley/slow-floorboard-creak.mp3" at={K.stairs + 1.0} vol={0.45} />
      <Cue src="soundeffect/human/strong-breathing.mp3" at={K.stairs} until={K.puppets} vol={0.22} fadeOut={0.4} />
      <Cue src="soundeffect/foley/creaky-door-open.mp3" at={K.doorUp + 0.35} vol={0.7} />

      {/* The puppet room. Silence, swaying creaks, my heartbeat; nothing at all before "चार". */}
      <Cue bed src="sound/ambience/creepy-tomb-ambience.mp3" at={K.doorUp + 0.5} until={K.jump} vol={0.3} fadeIn={1} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.puppets} until={K.jump} loop
        volAt={(t) => interpolate(t, [K.puppets, K.muniaFace, K.breaths[2]], [0.25, 0.4, 0.55], clamp)} />
      <Cue src="soundeffect/risers/suspense-swell.mp3" at={K.puppets} vol={0.35} />
      <Cue src="soundeffect/foley/creaky-wood.mp3" at={K.puppets + 1.0} vol={0.3} />
      <Cue src="soundeffect/foley/creaky-wood.mp3" at={K.puppets + 3.2} vol={0.22} />
      <Cue src="soundeffect/human/slow-heartbeat.mp3" at={K.muniaFace} until={K.breaths[3] - 0.3} loop fadeOut={0.2}
        volAt={(t) => interpolate(t, [K.muniaFace, K.breaths[2]], [0.4, 0.75], clamp)} />
      {K.breaths.slice(0, 3).map((b) => <Cue key={b} src="soundeffect/impacts/sub-boom.wav" at={b} vol={0.25} />)}

      {/* ⚡ "चार" */}
      {/* Everything stops dead with the cut to black. */}
      <Cue src="soundeffect/foley/puppets-karak.wav" at={K.jump} until={K.jump + 1.15} vol={0.9} fadeOut={0.06} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.jump} until={K.jump + 1.15} vol={0.8} fadeOut={0.06} />
      <Cue src="soundeffect/impacts/door-bang.wav" at={K.jump} until={K.jump + 1.15} vol={0.7} fadeOut={0.06} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.jump} until={K.jump + 1.15} vol={0.6} fadeOut={0.06} />
      <Cue src="soundeffect/foley/ghunghroo-chhan.wav" at={K.jump + 0.02} vol={0.8} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={K.jump + 0.05} until={K.jump + 1.15} vol={0.5} />
      <Cue src="soundeffect/human/boli-giggle.wav" at={K.jump + 0.55} until={K.jump + 1.15} vol={0.75} />

      {/* Running down; behind me, टक… टक… टक… */}
      <Cue src="soundeffect/human/strong-breathing.mp3" at={K.run} until={K.morning - 0.4} vol={0.5} fadeOut={0.4} />
      <Cue src="soundeffect/foley/walking-on-stones.mp3" at={K.run} until={K.back} vol={0.5} fadeOut={0.2} />
      <Cue src="soundeffect/human/fast-heartbeat.mp3" at={K.run} until={K.morning - 0.5} vol={0.35} loop fadeOut={0.5} />
      {K.taks.map((s, i) => <Cue key={s} src={i % 2 ? 'soundeffect/foley/wood-tak-2.wav' : 'soundeffect/foley/wood-tak.wav'} at={s} vol={0.9} />)}
      {K.taks.map((s, i) => <Cue key={`b${s}`} src="soundeffect/impacts/sub-boom.wav" at={s} vol={0.25 + i * 0.1} />)}

      {/* Morning: pigeons, the mandir bell. Then the footprints. */}
      <Cue bed src="soundeffect/foley/pigeons.wav" at={K.morning} until={K.laptop} vol={0.45} fadeIn={1} fadeOut={0.5} />
      <Cue src="soundeffect/foley/temple-bell.wav" at={K.morning + 0.6} vol={0.3} />
      <Cue src="soundeffect/foley/crow-caw.mp3" at={K.morning + 3.2} vol={0.15} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.morning + 1} until={K.laptop} loop
        volAt={(t) => interpolate(t, [K.morning + 1, K.bed, K.laptop], [0.1, 0.3, 0.4], clamp)} />
      <Cue src="soundeffect/foley/ghunghroo-chhan-2.wav" at={tl.word('s2p1-morning', 'गोल-गोल')} vol={0.4} />

      {/* The footage. */}
      <Cue src="soundeffect/foley/laptop-click.wav" at={K.laptop + 0.3} vol={0.6} />
      <Cue bed src="soundeffect/glitch/tape-hiss.wav" at={K.laptop + 0.35} until={K.cut} vol={0.12} loop />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.laptop + 0.35} until={K.cut} loop
        volAt={(t) => interpolate(t, [K.laptop, K.me, K.putla], [0.25, 0.45, 0.6], clamp)} />
      <Cue src="soundeffect/human/sleep-breathing.mp3" at={K.full} until={K.double} vol={0.25} fadeOut={0.05} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.double} vol={0.5} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={K.double - 0.05} until={K.double + 0.25} vol={0.3} />
      <Cue bed src="soundeffect/human/creepy-heavy-breathing.mp3" at={K.double + 0.3} until={K.putla} vol={0.25} />
      <Cue src="soundeffect/foley/neck-creak.wav" at={K.neck} vol={0.6} />
      {K.neckSteps.map((s, i) => <Cue key={s} src={i % 2 ? 'soundeffect/foley/wood-tak-2.wav' : 'soundeffect/foley/wood-tak.wav'} at={s} vol={i < 4 ? 0.7 : 0.95} />)}
      <Cue src="soundeffect/foley/neck-creak.wav" at={c1.end + 0.2} vol={0.5} />

      {/* ⚡ पधारो सा… */}
      <Cue src="soundeffect/impacts/door-bang.wav" at={K.putla} vol={0.7} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.putla} vol={0.8} />
      <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={K.putla} vol={0.6} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.putla} vol={0.55} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={K.putla + 0.02} until={K.putla + 0.6} vol={0.6} />
      <Cue src="soundeffect/foley/ghunghroo-chhan.wav" at={K.putla + 0.03} vol={0.8} />
      <Cue src="soundeffect/human/boli-giggle.wav" at={K.putlaEnd + 0.1} vol={0.7} />

      {/* The red thread → cut. */}
      <Cue src="soundeffect/foley/thread-pull.wav" at={K.thread - 0.2} vol={0.55} />
      <Cue src="soundeffect/human/slow-heartbeat.mp3" at={K.wrist} until={K.cut} vol={0.4} loop />
      <Cue src="soundeffect/risers/reverse-riser.wav" at={K.cut - 2} until={K.cut} vol={0.35} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.cut} vol={1} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.cut} vol={0.6} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.cta + 0.5} until={END} vol={0.12} fadeIn={1.5} fadeOut={1} loop />
      <Cue src="soundeffect/foley/ghunghroo-chhan-2.wav" at={END - 1.1} vol={0.45} />
    </>
  );
};

// ---------- On-screen text ----------

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 28px rgba(0,0,0,0.95)';
const RED = '#E0242E';
const text = (size: number, color = '#F4F4F4', font = FONT.caption): React.CSSProperties => ({
  position: 'absolute', left: 60, width: 960, textAlign: 'center', fontFamily: font, fontWeight: 800,
  fontSize: size, lineHeight: 1.25, color, textShadow: OUTLINE,
});

const RULES = [
  { at: K.rule1, to: K.rule2, text: <>रात 12 के बाद घुँघरू बजें…<br />तो ऊपर मत जाना।</> },
  { at: K.rule2, to: K.rule3, text: <>कठपुतली की आँख में<br />3 साँस से ज़्यादा मत देखना।</> },
  { at: K.rule3, to: K.oldcam - 0.2, text: <>कलाई पे लाल धागा दिखे…<br />तो सूरज उगने से पहले भाग जाना।</> },
];

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const frame = useCurrentFrame();
  const els: React.ReactNode[] = [];

  const hookEnd = tl.seg('s2p1-cold-1').end;
  const hookOut = interpolate(t, [hookEnd + 0.05, hookEnd + 0.3], [1, 0], clamp);
  if (hookOut > 0) {
    els.push(
      <div key="hook" style={{ ...text(92), top: 330, opacity: hookOut }}>
        बिस्तर पर जो सो रहा है…<br />
        <span style={{ color: RED, textShadow: `0 0 30px rgba(224,36,46,0.7), ${OUTLINE}` }}>वो मैं हूँ।</span>
      </div>,
      <div key="hp" style={{ ...text(38, '#cfe8cf'), top: 1640, opacity: 0.8 * hookOut, fontWeight: 400 }}>🎧 हेडफ़ोन लगाकर सुनें</div>,
    );
  }

  if (t >= K.title && t < K.lane) {
    const op = interpolate(t, [K.title, K.title + 0.12, K.lane - 0.35, K.lane], [0, 1, 1, 0], clamp);
    const g = t - K.title < 0.35 ? (random(`tg${frame}`) - 0.5) * 30 : 0;
    els.push(
      <AbsoluteFill key="title" style={{ background: '#000', opacity: op }}>
        <div style={{ ...text(190, '#f3efe6', FONT.title), top: 690, fontWeight: 400, textShadow: `${g}px 0 0 rgba(224,36,46,0.9), ${-g}px 0 0 rgba(60,200,255,0.6), 0 0 40px rgba(179,18,27,0.8)` }}>कठपुतली</div>
        <div style={{ ...text(52, '#c9c2b5'), top: 950, fontWeight: 400, letterSpacing: 4 }}>भाग 1/5 · पधारो सा</div>
      </AbsoluteFill>,
    );
  }

  if (t >= K.lane && t < K.lane + 3.2) {
    const op = interpolate(t, [K.lane + 0.2, K.lane + 0.7, K.lane + 2.6, K.lane + 3.2], [0, 1, 1, 0], clamp);
    els.push(
      <div key="before" style={{ ...text(70, '#f3efe6', FONT.memory), top: 250, opacity: op, fontWeight: 400 }}>तीन दिन पहले…</div>,
      <div key="where" style={{ ...text(38, '#EBD3A4'), top: 350, opacity: op * 0.85, fontWeight: 400, letterSpacing: 3 }}>जयपुर · परकोटा · शाम 6:40</div>,
    );
  }

  RULES.forEach((r, i) => {
    if (t < r.at || t >= r.to) return;
    const op = interpolate(t, [r.at, r.at + 0.25, r.to - 0.25, r.to], [0, 1, 1, 0], clamp);
    const pop = interpolate(t, [r.at, r.at + 0.15], [1.15, 1], clamp);
    els.push(
      <div key={`rule${i}`} style={{ position: 'absolute', top: 200, left: 0, width: 1080, opacity: op, transform: `scale(${pop})` }}>
        <div style={{ ...text(40, '#cfc8bb'), position: 'relative', left: 60, fontWeight: 400, letterSpacing: 4 }}>केसर बाई के नियम</div>
        <div style={{ ...text(120, RED, FONT.title), position: 'relative', left: 60, fontWeight: 400, textShadow: `0 0 30px rgba(224,36,46,0.6), ${OUTLINE}` }}>नियम {i + 1}</div>
        <div style={{ ...text(54), position: 'relative', left: 60 }}>{r.text}</div>
      </div>,
    );
  });

  K.breaths.forEach((b, i) => {
    const next = i < 3 ? K.breaths[i + 1] : K.jump;
    if (t < b - 0.05 || t >= next) return;
    const op = interpolate(t, [b - 0.05, b + 0.1], [0, 1], clamp);
    const four = i === 3;
    els.push(
      <div key={`br${i}`} style={{ position: 'absolute', top: 230, width: 1080, textAlign: 'center', opacity: op }}>
        <div style={{ fontFamily: FONT.title, fontSize: four ? 320 : 260, lineHeight: 1, color: four ? 'rgba(224,36,46,0.85)' : 'rgba(255,255,255,0.2)' }}>{i + 1}</div>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 40, color: four ? RED : 'rgba(255,255,255,0.35)', letterSpacing: 6 }}>साँस</div>
      </div>,
    );
  });

  if (t >= K.cta) {
    const a = (d: number, len = 0.6) => interpolate(t, [K.cta + d, K.cta + d + len], [0, 1], clamp);
    const pulse = 1 + Math.sin(t * 5) * 0.03;
    els.push(
      <div key="next" style={{ ...text(60, '#cfc8bb'), top: 400, opacity: a(0.2), fontWeight: 400, letterSpacing: 4 }}>भाग 2</div>,
      <div key="dor" style={{ ...text(170, '#f3efe6', FONT.title), top: 470, fontWeight: 400, opacity: a(0.4, 0.9), textShadow: `0 0 40px rgba(179,18,27,0.8), ${OUTLINE}` }}>डोर</div>,
      <div key="follow" style={{ position: 'absolute', top: 760, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(1.2) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 66, color: '#fff', padding: '12px 48px', border: `4px solid ${RED}`, borderRadius: 18, background: 'rgba(179,18,27,0.28)', transform: `scale(${pulse})`, textShadow: OUTLINE }}>
          FOLLOW करो — भाग 2 के लिए
        </div>
      </div>,
      <div key="cm" style={{ ...text(48, '#EBD3A4'), top: 1600, opacity: a(2.2) }}>कमेंट करो —<br />तुम ऊपर जाते या नहीं?</div>,
    );
  }

  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}</AbsoluteFill>;
};

// ---------- Composition ----------

export const S2Part1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const shot = SHOTS.find((s) => t >= s.from && t < s.to) ?? SHOTS[SHOTS.length - 1];
  const fi = shot.fadeIn ?? 0.35, fo = shot.fadeOut ?? 0.25;
  const opacity = Math.min(
    fi > 0 ? interpolate(t, [shot.from, shot.from + fi], [0, 1], clamp) : 1,
    fo > 0 ? interpolate(t, [shot.to - fo, shot.to], [1, 0], clamp) : 1,
  );
  const C = shot.C;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill style={{ opacity }}>
        <Flicker amount={0.05}><C t={t} tl={tl} start={shot.from} end={shot.to} /></Flicker>
      </AbsoluteFill>
      <Vignette strength={shot.vignette ?? 0.92} />
      <Grain />
      <ColorFlash t={t} at={K.who} color="#ffffff" peak={0.15} dur={0.25} />
      <ColorFlash t={t} at={K.title} peak={0.35} dur={0.4} />
      <ColorFlash t={t} at={K.jump} peak={0.6} dur={0.35} />
      <ColorFlash t={t} at={K.putla} color="#ffffff" peak={0.3} dur={0.25} />
      <ColorFlash t={t} at={K.cut} peak={0.25} dur={0.4} />
      <Overlays t={t} />
      <Captions t={t} tl={tl} hidden={['s2p1-cold-1']} top={shot.captionTop} />
      <SoundDesign />
    </AbsoluteFill>
  );
};
