// चौथा कंधा — PART 5 "कलश" (v2, HauntedToons; script: story6/scriptStory/part05-script.md). The story is now six parts;
// this part carries ONE twist: Papa died five days ago, and the bier was his. Recap: Maa at Amma's door with the kalash,
// "माँ… आप… आप कब से…?" (Part 4's take). Hook over it: "आज रात… किसी अपने को आवाज़ देना" / "जवाब न आए… तो?". Bhor on the
// stairs (Amma's rule; "पुरखे"), the silent thaali (ash; Papa's eyes slide to Chutki), the sound-only "छन्न" behind
// Maa's door, Maa facing the wall among broken glass, the cold corridor ⚡ JS1 (everyone's breath shows but Papa's),
// the silent feet-turning, the clock 11:58 → 12:00 and nothing (false relief), the thread, the bier in the room and
// the pret at its empty fourth corner ⚡ JS2 (the diya; the face crumbles to ash), Maa's plain sleepy "तू किससे बात कर
// रहा है?", "मरे हुए जवाब नहीं देते", the kalash ("स्व. अरविंद मिश्रा"), Lucknow, the pallu, the cap, the twist line +
// text, how he didn't know (hosh, the empty chair), Chutki's "माँ ने कहा था, तुम्हें मत बताना", ⚡ JS3 the face under the
// shroud snaps from Manu-like to Papa's, Papa's own "मनु… दरवाज़ा खोल दे।" as the ash creeps back to his lip. Whisper CTA,
// end card "PART 6 · आख़िरी भाग…", loop back to frame 0. Built under AGENTS.md "Reel retention rules (STRICT)".
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S6P5.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { Score } from '../lib/score';
import { Black } from '../lib/ut-p1';
import { GaliNight, TitleBg } from '../lib/ck-t';
import { AmmaNight } from '../lib/ck-p1v2';
import { BhorThaali } from '../lib/ck-p2v2';
import { MaaDoor } from '../lib/ck-p4';
import { ArthiRoom, ChutkiRoom, KafanFace, KalashName, LucknowMorning, MaaTruth, SirhaanePapa, ThaaliEmpty, TopiOff, TruthRoom, VanTruth } from '../lib/ck-p5';
import {
  BareWrist, BreathCorridor, ChutkiWall, DoorLine, FourthCorner, MaaWall, PapaBehindMaa, PapaEyesAsh, PapaHalfDark, SeedhiBhor, ThreadFloor,
  TurnFeet, WallClock,
} from '../lib/ck-p5v2';

export const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg, w = tl.word;
const END = tl.duration;
const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const LOOP = 0.6; // last seconds: back to the frame-0 shot (loop seam)
const ease = (p: number) => p * p * (3 - 2 * p);
const talkOf = (t: number, ...ids: string[]) => (ids.some((id) => t >= s(id).start && t < s(id).end) ? 1 : 0);

export const K = {
  title: s('s6p5-hook2').end + 0.2,
  bhor: s('s6p5-chita').start - 0.2,
  arthiIn: w('s6p5-chita', 'अर्थी') - 0.05,
  arthiOut: w('s6p5-chita', 'अर्थी') + 1.0,
  ash: s('s6p5-chita').end + 0.05,
  amma: s('s6p5-amma-aaj').start - 0.25,
  niyam: w('s6p5-amma-aaj', 'जिसे'),
  thaali: s('s6p5-amma-aaj').end + 0.1,
  eyes: s('s6p5-sfx-thump').start - 0.25,
  chhann: s('s6p5-sfx-chhann').start - 0.4,
  diya: s('s6p5-diya').start - 0.3,
  door: s('s6p5-maa-q').end + 0.1,
  relief: s('s6p5-maa-q').end + 2.1,
  push: s('s6p5-maa-q').end + 3.9,
  js1: s('s6p5-bhaap').start - 1.0,
  back: s('s6p5-bhaap').end + 0.1,
  feet: s('s6p5-ghuma').start - 2.6,
  wall: s('s6p5-ghuma').start - 0.1,
  clock: s('s6p5-ghadi').start - 0.3,
  m58: w('s6p5-ghadi', 'अट्ठावन'),
  m59: w('s6p5-ghadi', 'उनसठ'),
  m60: w('s6p5-ghadi', 'बारह'),
  tin: s('s6p5-dhaaga2').start - 1.2,
  creep: s('s6p5-dhaaga2').end,
  reveal: s('s6p5-pret5').start - 1.45,
  js2: s('s6p5-chhodo').start - 1.0,
  sach: s('s6p5-maa-kis2').start - 0.4,
  maa: s('s6p5-mare').start - 0.3,
  kalash: s('s6p5-paanch').start - 0.4,
  subHit: s('s6p5-paanch').start + 0.8,
  lucknow: s('s6p5-lucknow').start - 0.2,
  van: s('s6p5-lucknow').start + 1.7,
  slip: s('s6p5-lucknow').end + 0.4,
  wrist: s('s6p5-lucknow').end + 1.6,
  topi: s('s6p5-lucknow').end + 2.2,
  twist: s('s6p5-mare-the').start - 0.05,
  twistOff: s('s6p5-mare-the').end + 0.5,
  hosh: s('s6p5-hosh').start - 0.3,
  kursi: s('s6p5-kursi').start - 0.3,
  chutki: s('s6p5-jaane').start - 0.3,
  cliff: s('s6p5-chant-room').start,
  face: s('s6p5-chant-room').start + 0.5,
  js3: s('s6p5-chant-room').start + 1.8,
  papa: s('s6p5-papa-khol').start - 0.4,
  end: s('s6p5-papa-khol').end + 0.7,
};

// ---------- Picture ----------

export const Shot: React.FC<{ t: number; frame: number }> = ({ t }) => {
  if (t >= END - LOOP) return <MaaDoor t={t} talk={0} out={0.55} z={1} />;
  if (t < K.title) return <MaaDoor t={t} talk={0} out={0.55} z={1 + prog(t, 0, K.title) * 0.06} />;
  if (t < K.bhor) return <TitleBg t={t} />;
  if (t < K.arthiIn) return <SeedhiBhor t={t} p={prog(t, K.bhor, K.ash)} />;
  if (t < K.arthiOut) return <GaliNight t={t} d={0.62 - prog(t, K.arthiIn, K.arthiOut) * 0.08} lift={0} z={1.04} />;
  if (t < K.ash) return <SeedhiBhor t={t} p={prog(t, K.bhor, K.ash)} />;
  if (t < K.amma) return <MaaDoor t={t} talk={0} out={0.3} z={1.32} />;
  if (t < K.thaali) return <AmmaNight t={t} p={prog(t, K.amma, K.thaali) * 0.6} talk={talkOf(t, 's6p5-amma-aaj')} />;
  if (t < K.eyes) return <BhorThaali t={t} place={prog(t, K.thaali, K.thaali + 1.2)} />;
  if (t < K.chhann) return <PapaEyesAsh t={t} slide={prog(t, K.eyes + 0.1, K.eyes + 1.1)} />;
  if (t < K.diya) return <DoorLine t={t} />;
  if (t < K.door) return <DoorLine t={t} manu={prog(t, K.diya, K.diya + 2.2)} />;
  if (t < K.relief) return <MaaWall t={t} open={prog(t, K.door, K.door + 1.2)} />;
  if (t < K.js1) return <BreathCorridor t={t} push={prog(t, K.relief, K.js1)} papa={prog(t, K.push, K.push + 1.6)} />;
  if (t < K.feet) return <PapaHalfDark t={t} z={1.04 + prog(t, K.js1, K.back) * 0.05} back={prog(t, K.back, K.back + 1.2)} />;
  if (t < K.wall) return <TurnFeet t={t} turn={prog(t, K.feet + 0.5, K.feet + 2.0)} />;
  if (t < K.clock) return <ChutkiWall t={t} p={prog(t, K.wall, K.clock)} />;
  if (t < K.tin) {
    const mm = t < K.m58 ? 57 : t < K.m59 ? 58 : t < K.m60 ? 59 : 60;
    return <WallClock t={t} mm={mm} z={1 + prog(t, K.clock, K.tin) * 0.08} />;
  }
  if (t < K.reveal) return <ThreadFloor t={t} taut={prog(t, K.tin, K.tin + 0.3)} creep={prog(t, K.creep, K.creep + 2.6)} />;
  if (t < K.sach) return <FourthCorner t={t} z={1.12 - prog(t, K.reveal, K.reveal + 1.4) * 0.12} crumble={prog(t, K.js2, K.js2 + 0.9)} />;
  // The truth.
  if (t < K.maa) return <TruthRoom t={t} p={prog(t, K.sach, K.maa)} manuGo={ease(prog(t, s('s6p5-papase').start, s('s6p5-papase').start + 1))} />;
  if (t < K.kalash) return <MaaTruth t={t} talk={talkOf(t, 's6p5-mare')} z={1 + prog(t, K.maa, K.kalash) * 0.1} />;
  if (t < K.lucknow) return <KalashName t={t} p={prog(t, K.kalash, K.lucknow)} />;
  if (t < K.van) return <LucknowMorning t={t} shake={0.3} />;
  if (t < K.slip) return <VanTruth t={t} p={prog(t, K.van, K.slip)} />;
  if (t < K.wrist) return <MaaTruth t={t} talk={0} slip={prog(t, K.slip, K.wrist - 0.1)} z={1.1} />;
  if (t < K.topi) return <BareWrist t={t} />;
  if (t < K.twist) return <TopiOff t={t} off={prog(t, K.topi, K.topi + 0.7)} />;
  if (t < K.twistOff) return <Black />;
  if (t < K.kursi) return <SirhaanePapa t={t} p={prog(t, K.hosh, K.kursi)} />;
  if (t < K.chutki) return <ThaaliEmpty t={t} p={prog(t, K.kursi, K.chutki)} />;
  if (t < K.cliff) return <ChutkiRoom t={t} talk={talkOf(t, 's6p5-jaane')} />;
  // ⚡ The cliffhanger.
  if (t < K.face) return <ArthiRoom t={t} gust={prog(t, K.cliff, K.face)} z={1.05} />;
  if (t < K.papa) return <KafanFace t={t} morph={prog(t, K.js3, K.js3 + 0.12)} z={1.0 + prog(t, K.face, K.js3) * 0.1} />;
  if (t < K.end) return <PapaBehindMaa t={t} talk={talkOf(t, 's6p5-papa-khol')} ash={prog(t, s('s6p5-papa-khol').start, K.end)} />;
  return <TitleBg t={t} />;
};

// Grading (AGENTS.md rules 5 and 12): the bhor and the thaali dark-blue; Lucknow/the van sepia and dark; the twist's
// memories dark; the shroud held down.
export const grade = (t: number) => {
  if (t >= K.bhor && t < K.thaali) return 'brightness(0.85)';
  if (t >= K.thaali && t < K.eyes) return 'brightness(0.72) saturate(0.8)';
  if (t >= K.kalash && t < K.lucknow) return 'brightness(0.85)';
  if (t >= K.lucknow && t < K.slip) return 'sepia(0.85) brightness(0.42) contrast(1.05)';
  if (t >= K.hosh && t < K.chutki) return 'sepia(0.6) brightness(0.62)';
  if (t >= K.face && t < K.papa) return 'brightness(0.5)';
  return 'none';
};

// ---------- Sound ----------

const duck = (t: number) => {
  let d = 1;
  for (const g of tl.segments) if (!g.overlay && !g.id.includes('-sfx-')) d = Math.min(d, interpolate(t, [g.start - 0.15, g.start, g.end, g.end + 0.3], [1, 0.55, 0.55, 1], clamp));
  return d;
};

const Cue: React.FC<{ src: string; at: number; until?: number; vol?: number; fadeIn?: number; fadeOut?: number; loop?: boolean; bed?: boolean }> = ({
  src, at, until, vol = 1, fadeIn = 0, fadeOut = 0, loop, bed,
}) => {
  const { fps } = useVideoConfig();
  const dur = until !== undefined ? Math.max(1, Math.round((until - at) * fps)) : undefined;
  const volume = (f: number) => {
    const local = f / fps, tAbs = at + local;
    let v = vol;
    if (bed) v *= duck(tAbs);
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

// Chant lines fade in and out (the bundled ffmpeg has no afade), so they never cut mid-word.
const SegAudio: React.FC<{ id: string; file: string; start: number; fileDuration: number }> = ({ id, file, start, fileDuration }) => {
  const { fps } = useVideoConfig();
  const chant = id.includes('chant');
  const base = chant ? 0.6 : id === 's6p5-sfx-chhann' ? 0.9 : id.includes('-sfx-') ? 0.75 : 1;
  const volume = (f: number) => {
    if (!chant) return base;
    const local = f / fps;
    return base * Math.min(1, local / 0.7) * Math.min(1, Math.max(0, (fileDuration - local) / 0.9));
  };
  return (
    <Sequence from={Math.round(start * fps)} durationInFrames={Math.ceil(fileDuration * fps) + 3} layout="none" name={id}>
      <Html5Audio src={staticFile(file)} volume={volume} />
    </Sequence>
  );
};

const F = 'soundeffect/foley/', I = 'soundeffect/impacts/', H = 'soundeffect/human/';
export const SoundDesign: React.FC = () => {
  const creaks = (from: number, until: number, gap: number, vol: number) =>
    Array.from({ length: Math.max(0, Math.floor((until - from) / gap)) }).map((_, i) => <Cue key={`cr${from}${i}`} src={`${F}creaky-wood.mp3`} at={from + i * gap} until={from + i * gap + 1.4} vol={vol} fadeOut={0.3} />);
  return (
    <>
      {tl.segments.map((g) => <SegAudio key={g.id} id={g.id} file={g.file} start={g.start} fileDuration={g.fileDuration} />)}
      {/* The score (Story 1 Part 1's recipe): a drone that climbs, an organ under the last act; pieces stop at every silence. */}
      <Score duck={duck}
        drone={[
          [K.bhor, K.thaali, 0.1, 0.2], [K.wall, K.clock, 0.14, 0.2], [s('s6p5-rahat').end, K.js2 - 1.2, 0.14, 0.4],
          [K.sach, K.lucknow, 0.14, 0.26], [K.chutki, K.cliff, 0.16, 0.4],
        ]}
        organ={[[s('s6p5-rahat').end, K.js2 - 1.2, 0.12, 0.12], [K.chutki, K.cliff, 0.12, 0.12]]} />
      {/* Frame 0: the ghat bell's tail (Part 4's last sound), Maa's lamp, a low drone. */}
      <Cue src={`${F}temple-bell.wav`} at={0} until={2.6} vol={0.26} fadeOut={1.4} />
      <Cue bed src={`${F}diya-flame-flutter.wav`} at={0} until={K.title} vol={0.22} fadeOut={0.3} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={0} until={K.title} vol={0.2} loop fadeOut={0.3} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={w('s6p5-hook2', 'जवाब')} vol={0.32} />
      {/* Title. */}
      <Cue src={`${I}cinematic-whoosh-deep-impact.mp3`} at={K.title} vol={0.45} />
      {/* Bhor: cold wind, a far bamboo creak; Amma. */}
      <Cue bed src="sound/ambience/scary-wind.mp3" at={K.bhor} until={K.thaali} vol={0.12} fadeIn={0.5} fadeOut={0.5} />
      <Cue src={`${F}creaky-wood.mp3`} at={K.ash + 0.2} until={K.ash + 1.6} vol={0.16} fadeOut={0.4} />
      <Cue src={`${H}child-breath.wav`} at={K.bhor + 0.3} until={K.ash} vol={0.08} fadeIn={0.4} fadeOut={0.4} />
      {/* The silent thaali: the lamp; the SFX segments carry the clink and the thump. */}
      <Cue bed src={`${F}diya-flame-flutter.wav`} at={K.thaali} until={K.chhann} vol={0.16} fadeIn={0.3} fadeOut={0.3} />
      {/* The sound-only scare: behind the shut door, after the "छन्न", a muffled sob. */}
      <Cue src={`${H}sobbing-in-fear.mp3`} at={s('s6p5-sfx-chhann').end + 0.1} until={s('s6p5-sfx-chhann').end + 1.6} vol={0.1} fadeIn={0.2} fadeOut={0.5} />
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={K.chhann} until={K.feet} vol={0.26} fadeIn={0.4} fadeOut={0.4} />
      <Cue src={`${F}barefoot-steps.wav`} at={K.diya + 0.3} until={K.door - 0.4} vol={0.18} fadeOut={0.3} />
      <Cue src={`${F}creaky-door-open.mp3`} at={K.door} until={K.door + 1.6} vol={0.3} fadeOut={0.4} />
      {/* JS1: the relief, a heartbeat; the hit; the ringing. */}
      <Cue src={`${H}slow-heartbeat.mp3`} at={K.relief} until={K.js1} vol={0.3} fadeIn={0.4} />
      <Cue src={`${H}child-breath.wav`} at={K.relief} until={K.js1} vol={0.1} fadeIn={0.3} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js1 - 0.05} until={K.js1 + 1.0} vol={0.9} fadeOut={0.5} />
      <Cue src={`${I}sub-boom.wav`} at={K.js1 - 0.05} vol={0.75} />
      <Cue src={`${H}tinnitus-ring.wav`} at={K.js1 + 0.3} until={K.js1 + 1.3} vol={0.1} fadeOut={0.4} />
      {/* The silent feet-turning: the cot's ropes. */}
      <Cue src={`${F}creaky-wood.mp3`} at={K.feet + 0.6} until={K.feet + 2.0} vol={0.26} fadeOut={0.3} />
      {/* The clock, then nothing at 12:00. */}
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={K.wall} until={K.reveal} vol={0.24} fadeIn={0.4} fadeOut={0.4} />
      <Cue src={`${F}clock-tick-tock.mp3`} at={K.clock} until={K.m60 + 0.6} vol={0.34} loop fadeOut={0.3} />
      <Cue src={`${H}sleep-breathing.mp3`} at={K.m60 + 0.6} until={K.tin} vol={0.12} fadeIn={0.4} fadeOut={0.4} />
      {/* The thread: the pluck, the quilt dragging, a heartbeat. */}
      <Cue src={`${F}thread-pull.wav`} at={K.tin} vol={0.5} />
      <Cue src={`${F}razai-drag.wav`} at={K.creep} until={K.creep + 2.6} vol={0.34} fadeOut={0.3} />
      <Cue src={`${H}fast-heartbeat.mp3`} at={K.creep + 2.6} until={K.js2} vol={0.3} fadeIn={0.2} fadeOut={0.2} />
      {/* JS2: the bier in the room; the crumbling face. */}
      <Cue bed src="sound/drones/drone-terror-ambience.mp3" at={K.reveal} until={K.sach} vol={0.16} fadeIn={0.6} fadeOut={0.6} />
      {creaks(K.reveal, K.js2, 1.3, 0.2)}
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js2 - 0.05} until={K.js2 + 1.0} vol={0.92} fadeOut={0.5} />
      <Cue src={`${F}wood-hit.mp3`} at={K.js2 - 0.05} vol={0.45} />
      <Cue src={`${I}sub-boom.wav`} at={K.js2 - 0.05} vol={0.7} />
      <Cue src={`${F}frost-crackle.wav`} at={K.js2} until={K.js2 + 1.4} vol={0.35} fadeOut={0.5} />
      <Cue src={`${H}tinnitus-ring.wav`} at={K.js2 + 0.3} until={K.js2 + 1.1} vol={0.09} fadeOut={0.4} />
      {/* The truth: the lamplit room, a heartbeat; Maa crying; the kalash (sub-hit); the cap (sub-boom). */}
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={K.sach} until={K.cliff} vol={0.24} fadeIn={0.4} fadeOut={0.4} />
      <Cue bed src={`${F}diya-flame-flutter.wav`} at={K.sach} until={K.lucknow} vol={0.13} fadeIn={0.4} fadeOut={0.4} />
      <Cue src={`${H}slow-heartbeat.mp3`} at={s('s6p5-papase').start} until={K.maa + 1} vol={0.28} fadeIn={0.4} fadeOut={0.5} />
      <Cue src={`${H}sad-crying.mp3`} at={K.maa + 0.4} until={K.kalash + 0.4} vol={0.1} fadeIn={0.6} fadeOut={0.6} />
      <Cue src={`${I}sub-boom.wav`} at={K.subHit} vol={0.6} />
      <Cue src={`${I}deep-drum-heartbeat.mp3`} at={K.subHit} until={K.lucknow + 0.3} vol={0.28} fadeOut={0.3} />
      <Cue bed src="soundeffect/glitch/tape-hiss.wav" at={K.lucknow} until={K.slip} vol={0.08} loop fadeIn={0.3} fadeOut={0.3} />
      <Cue src="soundeffect/glitch/static-whoosh.mp3" at={K.lucknow - 0.05} vol={0.22} />
      <Cue src="soundeffect/glitch/static-whoosh.mp3" at={K.van - 0.05} vol={0.2} />
      <Cue src={`${F}frost-crackle.wav`} at={K.van} until={K.slip} vol={0.2} fadeOut={0.3} />
      <Cue src={`${I}sub-boom.wav`} at={K.topi + 0.3} vol={0.8} />
      <Cue src={`${I}big-cinematic-impact.mp3`} at={K.topi + 0.3} vol={0.35} />
      {/* After the twist: memories, quiet. */}
      <Cue bed src="soundeffect/glitch/tape-hiss.wav" at={K.hosh} until={K.chutki} vol={0.06} loop fadeIn={0.4} fadeOut={0.4} />
      <Cue src={`${H}sad-crying.mp3`} at={K.chutki + 0.3} until={K.cliff} vol={0.08} fadeIn={0.5} fadeOut={0.5} />
      {/* ⚡ The cliffhanger: the gust; the swell; the morph hit; the ringing; then Papa's own voice. */}
      <Cue src="soundeffect/risers/cinematic-wind-swell.mp3" at={K.cliff - 0.3} vol={0.32} />
      <Cue src="soundeffect/risers/suspense-swell.mp3" at={K.face - 0.2} until={K.js3} vol={0.28} fadeOut={0.1} />
      {creaks(K.cliff, K.js3, 1.2, 0.2)}
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js3 - 0.05} until={K.js3 + 1.0} vol={0.92} fadeOut={0.5} />
      <Cue src={`${I}sub-boom.wav`} at={K.js3 - 0.05} vol={0.75} />
      <Cue src={`${H}tinnitus-ring.wav`} at={K.js3 + 0.2} until={K.js3 + 1.6} vol={0.1} fadeOut={0.5} />
      {/* End card: low drone; the loop seam brings frame 0's bed back (bell tail, lamp, drone). */}
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.end} until={END - LOOP} vol={0.14} loop fadeIn={0.5} fadeOut={0.4} />
      <Cue src={`${F}temple-bell.wav`} at={END - LOOP - 0.4} until={END} vol={0.16} fadeIn={0.3} />
      <Cue src={`${F}diya-flame-flutter.wav`} at={END - LOOP - 0.3} until={END} vol={0.22} fadeIn={0.4} />
      <Cue src="sound/drones/low-drone-loop.wav" at={END - LOOP - 0.3} until={END} vol={0.2} loop fadeIn={0.4} />
    </>
  );
};

// ---------- Text ----------

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';
const RED = '#c0141c';
const redGlow = `0 0 24px rgba(255,40,40,0.6), ${OUTLINE}`;
const text = (size: number, color = '#f4f4f4', font = FONT.caption): React.CSSProperties => ({
  position: 'absolute', left: 60, width: 960, textAlign: 'center', fontFamily: font, fontWeight: font === FONT.caption ? 800 : 400,
  fontSize: size, lineHeight: 1.25, color, textShadow: OUTLINE,
});
const fade = (t: number, a: number, b: number, f = 0.25) => interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);

// Watermark: only the handle, small and faint.
const Brand: React.FC = () => (
  <div style={{ position: 'absolute', top: 140, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 26, color: '#ffffff', opacity: 0.3, textShadow: OUTLINE, letterSpacing: 1 }}>
    @hauntedtoons.horror
  </div>
);

const Pill: React.FC<{ label: string; opacity: number; top?: number; red?: boolean; size?: number }> = ({ label, opacity, top = 260, red, size = 46 }) => (
  <div style={{ position: 'absolute', top, width: 1080, display: 'flex', justifyContent: 'center', opacity }}>
    <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: size, color: '#fff', padding: '6px 30px', borderRadius: 14, border: red ? `4px solid ${RED}` : 'none', background: red ? 'rgba(120,10,16,0.6)' : 'rgba(5,7,12,0.6)', textShadow: OUTLINE, letterSpacing: 1 }}>{label}</div>
  </div>
);

const Band: React.FC<{ top: number; h: number; opacity: number }> = ({ top, h, opacity }) => (
  <div style={{ position: 'absolute', top, left: 0, width: 1080, height: h, opacity, background: 'linear-gradient(180deg, rgba(5,7,12,0) 0%, rgba(5,7,12,0.85) 25%, rgba(5,7,12,0.85) 75%, rgba(5,7,12,0) 100%)' }} />
);

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  // Frame 0 (and the loop seam, the red line not in yet, so the seam matches frame 0): the hook, big.
  {
    const hk = t < K.end ? interpolate(t, [K.title - 0.3, K.title], [1, 0], clamp) : prog(t, END - LOOP, END - 0.2);
    if (hk > 0) {
      const pop = w('s6p5-hook2', 'जवाब');
      const red = t < K.end ? interpolate(t, [pop - 0.05, pop + 0.12], [0, 1], clamp) : 0;
      els.push(
        <div key="hk" style={{ position: 'absolute', top: 420, left: 60, width: 960, opacity: hk }}>
          <div style={{ ...text(88, '#f4f4f4', FONT.title), position: 'relative', left: 0 }}>आज रात… किसी अपने<br />को आवाज़ देना</div>
          <div style={{ ...text(100, RED, FONT.title), position: 'relative', left: 0, marginTop: 14, opacity: red, textShadow: redGlow, transform: `scale(${1.2 - 0.2 * red})` }}>जवाब न आए… तो?</div>
        </div>,
      );
    }
  }
  const recap = fade(t, 0.05, s('s6p5-recap').end + 0.2, 0.3);
  if (recap > 0) els.push(<Pill key="rc" label="पिछले भाग में…" opacity={recap} top={260} size={40} />);
  // Title (≤ 1.6 s): the part's starting counts.
  if (t >= K.title && t < K.bhor) {
    const a = (d: number) => interpolate(t, [K.title + d, K.title + d + 0.25], [0, 1], clamp) * interpolate(t, [K.bhor - 0.2, K.bhor], [1, 0], clamp);
    els.push(
      <div key="t2" style={{ ...text(190, '#f4f4f4', FONT.title), top: 440, opacity: a(0), textShadow: redGlow, transform: `scale(${1 + (1 - a(0)) * 0.15})` }}>चौथा कंधा</div>,
      <div key="t3" style={{ ...text(64, '#ff3b3b'), top: 720, opacity: a(0.15), textShadow: redGlow }}>PART 5</div>,
      <Pill key="t4" label="🔴 रात 5/5 · पहला पहर" opacity={a(0.3)} top={830} red size={50} />,
      <Pill key="t5" label="कंधे 3/4" opacity={a(0.4)} top={920} size={44} />,
      <Pill key="t6" label="आधी रात तक" opacity={a(0.5)} top={1000} size={40} />,
    );
  }
  const k34 = fade(t, K.arthiIn + 0.05, K.arthiOut, 0.15);
  if (k34 > 0) els.push(<Pill key="k34" label="कंधे 3/4" opacity={k34} top={300} />);
  const ny = fade(t, K.niyam, s('s6p5-amma-aaj').end + 0.4, 0.3);
  if (ny > 0) els.push(
    <Band key="nyb" top={1060} h={300} opacity={ny} />,
    <div key="ny" style={{ ...text(66, '#f4f4f4', FONT.title), top: 1110, opacity: ny }}>जिसे जाने न दिया जाए…<br />वो अकेला नहीं जाता</div>,
  );
  // The clock pill, ticking with the count.
  if (t >= K.m58 - 0.05 && t < K.tin) {
    const label = t < K.m59 ? '🕛 11:58' : t < K.m60 ? '🕛 11:59' : '🕛 12:00';
    els.push(<Pill key="clk" label={label} opacity={fade(t, K.m58 - 0.05, K.tin, 0.2)} top={300} red={t >= K.m60} size={56} />);
  }
  const k34b = fade(t, K.reveal + 0.6, K.sach, 0.3);
  if (k34b > 0) els.push(<Pill key="k34b" label="कंधे 3/4" opacity={k34b} top={300} />);
  // The twist: the same words on screen, on a clean frame (≥ 2.5 s).
  const tw = fade(t, K.twist, K.twistOff, 0.25);
  if (tw > 0) els.push(
    <div key="tw1" style={{ ...text(84, '#f4f4f4', FONT.title), top: 760, opacity: tw }}>पापा पाँच दिन पहले ही<br />मर चुके थे।</div>,
    <div key="tw2" style={{ ...text(84, RED, FONT.title), top: 1010, opacity: tw * interpolate(t, [w('s6p5-mare-the', 'अर्थी') - 0.3, w('s6p5-mare-the', 'अर्थी')], [0, 1], clamp), textShadow: redGlow }}>वो अर्थी… उन्हीं की थी।</div>,
  );
  // End card (rule 13): PART 6 · आख़िरी भाग…
  if (t >= K.end) {
    const out = 1 - prog(t, END - LOOP - 0.4, END - LOOP);
    const a = (d: number, len = 0.35) => interpolate(t, [K.end + d, K.end + d + len], [0, 1], clamp) * out;
    els.push(
      <div key="e0" style={{ ...text(46, '#cfd8e6'), top: 330, opacity: a(0) }}>पापा पाँच दिन से जा क्यों नहीं<br />पा रहे थे? 👇</div>,
      <Pill key="e1" label="🔴 रात 5/5 · अभी बाकी है" opacity={a(0.15)} top={500} red size={46} />,
      <div key="e2" style={{ ...text(104, RED, FONT.title), top: 620, opacity: a(0.3), textShadow: redGlow }}>PART 6 · आख़िरी भाग…</div>,
      <div key="e3" style={{ ...text(60, '#f4f4f4', FONT.title), top: 790, opacity: a(0.5) }}>पाँचवीं रात अभी ख़त्म नहीं हुई…<br />पापा जाएँगे, या चुटकी?</div>,
      <div key="e4" style={{ ...text(60), top: 1000, opacity: a(0.7) }}>@hauntedtoons.horror</div>,
      <div key="e5" style={{ position: 'absolute', top: 1110, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(0.85) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 44, color: '#fff', padding: '10px 34px', border: `4px solid ${RED}`, background: 'rgba(208,32,42,0.25)', textShadow: OUTLINE }}>FOLLOW करो · ताकि PART 6 मिस न हो</div>
      </div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<Brand /></AbsoluteFill>;
};

// ---------- Composition ----------

// silent: picture only (the YouTube cut's blurred side fill draws a second, muted copy).
export const S6Part5: React.FC<{ silent?: boolean }> = ({ silent = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const jolt = (t >= K.js1 && t < K.js1 + 0.35) || (t >= K.js2 && t < K.js2 + 0.35) || (t >= K.js3 && t < K.js3 + 0.35) || (t >= K.topi + 0.3 && t < K.topi + 0.55);
  const shake = jolt ? 24 : 2.5;
  const endCard = t >= K.end && t < END - LOOP;
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <Flicker amount={0.04}>
        <Camera progress={0} zoom={[1.03, 1.03]} shake={shake}>
          <AbsoluteFill style={{ filter: grade(t) }}>
            <svg width={1080} height={1920} viewBox="0 0 1080 1920"><Shot t={t} frame={frame} /></svg>
          </AbsoluteFill>
        </Camera>
      </Flicker>
      {endCard && <AbsoluteFill style={{ background: 'rgba(3,4,7,0.82)' }} />}
      <ColorFlash t={t} at={K.js1} color="#ff2a1a" peak={0.4} dur={0.2} />
      <ColorFlash t={t} at={K.js2} color="#ff7a20" peak={0.45} dur={0.2} />
      <ColorFlash t={t} at={K.js3} color="#f4f6ff" peak={0.45} dur={0.2} />
      {(t >= K.lucknow && t < K.slip) && <ColorFlash t={t} at={K.lucknow} color="#f4efe2" peak={0.25} dur={0.16} />}
      <Vignette strength={0.85} />
      <Grain opacity={0.08} />
      <Overlays t={t} />
      {t < K.end && !(t >= K.title && t < K.bhor) && !(t >= K.twist && t < K.twistOff) ? <Captions t={t} tl={tl} hidden={['s6p5-hook2', 's6p5-mare-the']} top={1290} /> : null}
      {silent ? null : <SoundDesign />}
    </AbsoluteFill>
  );
};
