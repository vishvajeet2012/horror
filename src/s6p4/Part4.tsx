// चौथा कंधा — PART 4 "प्रेत" (HauntedToons), v2 (story6/scriptStory/part04-script.md, the only P4 script).
// Frame 0: Part 3's last shot (the lane, the sindoor bend, the boy with the shaved head running); the far chant at
// 0.1 s; the recap (Part 3's own take): "और मोड़ पर… वो "मैं"… कंधा छोड़कर भाग गया।"; the hook to the viewer over a
// night-vision room: "आज रात… फ़ोन का कैमरा चालू करके सोना।" Title (रात 4/5 · कंधे 3/4). Dawn at the mod; the bier on
// three shoulders; the phone. The footage (Part 3's same night, its sounds through the phone's mic): Chutki turns
// Papa's feet to the door "…ताकि आप जा सको।" (left), walks to the urgent chant at the door, the kundi from inside,
// "आ जाओ। पापा सो गए हैं।" (right); the picture dies (sound only: "राम—"); three torn smudges at the crack, the drag,
// Maa's "…बंद कर दे।", her karvat; Chutki under the niche looking up into the lens, sobbing (centre). JS1: the black
// glass, her face behind his shoulder, her plain "भैया… देख लिया?" — 💥 on his turn. Threshold: "तुम फिर भाग गए?"; her
// fingers: रात 1/5 … 4/5, "एक रात अभी बाकी थी।" Night: the chewing above her cot, ash sifting down; the roof empty;
// 1.8 s; ash on his cap — JS2 💥 Papa above against the moon (backlit, no shadow): "भूख लगती है, मनु…". The bier in
// the lane; down; the relief; the torch, the thread, her toes tied; the empty foot of the cot — JS3 💥 a slice of a
// face; the phone face-down: black; "कल रात… पापा अकेले नहीं जाएँगे, चुटकी।" The thread snaps; up to Amma: Golu, the
// rule (spoken and written); Chutki's eyes on the door; "जिसकी ये अर्थी है… चार दिन पहले"; the cold montage; Maa at
// the door (Chutki hides her face): "कल तुझे घाट चलना ही होगा।" — "माँ… आप कब से…?" The lamp shrinks to her eyes,
// the kalash, the ghat bell 💥 रात 4/5 → 5/5. Whisper CTA, end card (PART 5 में…), loop seam into frame 0.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S6P4.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { Score } from '../lib/score';
import { Black } from '../lib/ut-p1';
import { GaliNight, TitleBg } from '../lib/ck-t';
import { AmmaRoom, Chhat, ColdPapa, ColdThaali, DehleezChutki, MaaDoor, ModDawn, PhoneWatch, RecapBend, Stairs, ThaaliUntouched, WetHair } from '../lib/ck-p4';
import {
  AshOnCap, DarkDoorway, FingerCount, FootageDim, HalfDark, HoldChutki, HookRoomNV, IRBlack, LensLow, PapaAbove, PhoneBlack, TiedToes, TorchRoom, WatchCot,
} from '../lib/ck-p4v2';

export const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg, w = tl.word;
const END = tl.duration;
const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const LOOP = 0.6; // last seconds: back into the frame-0 shot (loop seam, AGENTS.md retention rules)
const talkOf = (t: number, ...ids: string[]) => (ids.some((id) => t >= s(id).start && t < s(id).end) ? 1 : 0);

export const K = {
  hookCut: s('s6p4-recap').end + 0.18, // the recap shot → the night-vision "your room"
  pop: w('s6p4-hook2', 'सुबह'),
  title: s('s6p4-hook2').end + 0.15,
  dawn: s('s6p4-hook2').end + 1.75, // title card 1.6 s
  insert: w('s6p4-premise', 'आती थी'),
  insertEnd: s('s6p4-premise').end + 0.3,
  foot: s('s6p4-pairudhar').start - 1.1, // the footage fills the screen; her eyes open
  walk: s('s6p4-chant-ff').start, // she walks toward the chant at the door
  kundi: s('s6p4-aajao').start - 0.45, // "खट" from inside
  ir: s('s6p4-aajao').end + 0.15, // the picture dies: sound only
  back: s('s6p4-aajao').end + 1.95, // the picture returns: three torn smudges at the crack
  karvat: s('s6p4-maa-ff').end + 0.05,
  approach: s('s6p4-maa-ff').end + 0.15,
  lens: s('s6p4-maa-ff').end + 1.9,
  black: s('s6p4-lens2').end + 0.1, // the video ends: black glass
  finger: s('s6p4-paanch').start - 0.25,
  go: s('s6p4-baaki').start - 0.2,
  night: s('s6p4-palak').start - 0.6,
  crunch: s('s6p4-palak').end + 0.1,
  look: s('s6p4-palak').end + 0.6,
  climb: s('s6p4-palak').end + 2.4,
  roof: s('s6p4-palak').end + 4.3,
  lane: s('s6p4-hansi').end + 0.1,
  ledge: s('s6p4-hansi').end + 2.1,
  down: s('s6p4-hansi').end + 2.8,
  room: s('s6p4-hansi').end + 4.6, // the relief
  torch: s('s6p4-dhaaga').start - 2.4,
  quilt: s('s6p4-dhaaga').start - 0.6,
  sweep: s('s6p4-dhaaga').end + 0.05, // the beam to the foot of the cot: empty
  pick: s('s6p4-kal').end + 0.1, // the phone picked up: half dark
  snap: s('s6p4-kal').end + 0.95,
  up: s('s6p4-kal').end + 1.15,
  amma: s('s6p4-amma1b').start - 0.6,
  niyam: s('s6p4-amma-niyam').start,
  eyes: w('s6p4-amma-niyam', 'अकेला') - 0.1, // Chutki's eyes open on the door (no words)
  eyesShut: w('s6p4-amma-niyam', 'अकेला') + 1.9,
  ammaBack: s('s6p4-amma2b').start - 0.25,
  doorLook: w('s6p4-amma2b', 'जिसकी') + 0.15, // the dark doorway, the blurred figure (≤ 0.6 s)
  hush: s('s6p4-amma2b').end + 0.1,
  hide: s('s6p4-jawab').end + 0.05, // Chutki hides her face in his shoulder
  maa: s('s6p4-maa').start - 0.3,
  shrink: s('s6p4-kabse').end + 0.1, // the lamp shrinks to her eyes; the kalash lifts
  bell: s('s6p4-cta2').start - 1.2, // 💥 the ghat bell, रात 5/5
  end: s('s6p4-cta2').start - 0.1,
};
export const JS1 = s('s6p4-dekh').end + 0.2; // 💥 on his turn (the plain voice stays clean)
export const JS2 = s('s6p4-raakh').start - 0.8; // 💥 Papa above against the moon
export const JS3 = s('s6p4-dhaaga').end + 1.3; // 💥 the slice of a face in the torch beam
export const DROP = JS3 + 0.55; // the phone falls face-down: black
const ASHFALL = JS2 - 1.5;

// ---------- Picture ----------

export const Shot: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  if (t >= END - LOOP) return (
    <g>
      <RecapBend t={t} p={0} />
      <rect width={1080} height={1920} fill="#000" opacity={0.6 * (1 - prog(t, END - LOOP, END - 0.2))} />
    </g>
  );
  if (t < K.hookCut) return <RecapBend t={t} p={prog(t, 0, K.hookCut) * 0.6} />;
  if (t < K.title) return <HookRoomNV t={t} frame={frame} push={prog(t, K.hookCut, K.title)} />;
  if (t < K.dawn) return <TitleBg t={t} />;
  if (t < K.insert) return <ModDawn t={t} p={prog(t, K.dawn, K.insert)} wake={prog(t, K.dawn + 0.3, K.dawn + 1.4)} />;
  if (t < K.insertEnd) return <GaliNight t={t} d={0.62 - prog(t, K.insert, K.insertEnd) * 0.08} lift={0} z={1.04} />;
  if (t < K.foot) return (
    <g>
      <PhoneWatch t={t} frame={frame} push={prog(t, s('s6p4-camera').end - 0.3, K.foot)} />
      <rect width={1080} height={1920} fill="#0a1424" opacity={0.45} />
    </g>
  );
  if (t < K.ir) {
    const rise = prog(t, K.foot + 0.5, s('s6p4-pairudhar').start + 0.6);
    const turn = prog(t, s('s6p4-pairudhar').start + 1.0, s('s6p4-pairudhar').end + 0.3);
    const door = prog(t, K.walk, s('s6p4-aajao').start - 0.15);
    return <FootageDim t={t} frame={frame} t0={K.foot} eyes={prog(t, K.foot + 0.1, K.foot + 0.5)} rise={turn > 0 ? 1 : rise} turn={door > 0 ? 1 : turn} door={door} faces={0} approach={0} />;
  }
  if (t < K.back) return <IRBlack t={t} frame={frame} t0={K.foot} />;
  if (t < K.lens) {
    const approach = prog(t, K.approach, K.lens);
    return <FootageDim t={t} frame={frame} t0={K.foot} eyes={1} rise={1} turn={1} door={approach > 0 ? 1 : 1} faces={approach > 0 ? 1 - approach : 1} approach={approach} karvat={prog(t, K.karvat, K.karvat + 0.7)} />;
  }
  if (t < K.black) return <LensLow t={t} frame={frame} t0={K.foot} talk={talkOf(t, 's6p4-lens2')} z={1 + prog(t, K.lens, K.black) * 0.12} />;
  if (t < JS1) return <PhoneBlack t={t} appear={prog(t, s('s6p4-dekh').start - 0.9, s('s6p4-dekh').start - 0.3)} />;
  if (t < K.finger) return <DehleezChutki t={t} talk={talkOf(t, 's6p4-bhaage2')} go={0} z={1.12 + prog(t, JS1, K.finger) * 0.05} />;
  if (t < K.go) {
    const n = t < s('s6p4-paanch').start + 0.3 ? 0 : Math.min(4, 1 + 4 * prog(t, s('s6p4-paanch').start + 0.3, s('s6p4-paanch').end - 0.5));
    return <FingerCount t={t} n={n} />;
  }
  if (t < K.night) return <DehleezChutki t={t} talk={0} go={prog(t, K.go + 0.6, K.go + 2.4)} z={1.17} />;
  if (t < K.climb) return <WatchCot t={t} look={prog(t, K.look, K.look + 1.2)} ash={prog(t, K.crunch + 0.2, K.crunch + 1.2)} z={1.02 + prog(t, K.night, K.climb) * 0.06} />;
  if (t < K.roof) return <Stairs t={t} p={prog(t, K.climb, K.roof)} />;
  if (t < ASHFALL) return <Chhat t={t} p={prog(t, K.roof, ASHFALL) * 0.6} papa={false} />;
  if (t < JS2) return <AshOnCap t={t} p={prog(t, ASHFALL, JS2 - 0.05)} />;
  if (t < K.lane) {
    const talk = talkOf(t, 's6p4-bhookh'), laugh = talkOf(t, 's6p4-hansi');
    return <PapaAbove t={t} talk={talk} laugh={laugh} puff={laugh} z={1 + prog(t, JS2, K.lane) * 0.1} />;
  }
  if (t < K.ledge) return <GaliNight t={t} d={0.5 + prog(t, K.lane, K.ledge) * 0.1} lift={0.1} z={1.06} />;
  if (t < K.down) return <PapaAbove t={t} talk={0} laugh={0} puff={0} empty={1} z={1.08} />;
  if (t < K.room) return <g transform="translate(0 1920) scale(1 -1)"><Stairs t={t} p={prog(t, K.down, K.room)} /></g>;
  if (t < K.torch) return <WatchCot t={t} look={0} ash={1} z={1.08} />;
  if (t < K.quilt) return <TorchRoom t={t} follow={prog(t, K.torch, K.quilt)} />;
  if (t < DROP) {
    const sweep = t < JS3 - 0.25 ? prog(t, K.sweep, K.sweep + 0.9) : 1 + prog(t, JS3 - 0.25, JS3);
    return <TiedToes t={t} quilt={prog(t, K.quilt, K.quilt + 0.5)} sweep={sweep} face={t >= JS3 ? 1 : 0} />;
  }
  if (t < K.pick) return <Black />;
  if (t < K.up) return <HalfDark t={t} snap={prog(t, K.pick + 0.3, K.snap)} />;
  if (t < K.amma) return <Stairs t={t} p={prog(t, K.up, K.amma)} />;
  if (t < K.niyam) return <AmmaRoom t={t} talk={talkOf(t, 's6p4-amma1b')} z={1.0 + prog(t, K.amma, K.niyam) * 0.25} cx={430} cy={760} />;
  if (t < K.eyes) return <AmmaRoom t={t} talk={talkOf(t, 's6p4-amma-niyam')} z={1.25 + prog(t, K.niyam, K.eyes) * 0.15} cx={700} cy={1020} />;
  if (t < K.ammaBack) return <HoldChutki t={t} eyes={prog(t, K.eyes + 0.3, K.eyes + 0.6) * (1 - prog(t, K.eyesShut, K.eyesShut + 0.4))} hide={0} />;
  if (t >= K.doorLook && t < K.doorLook + 0.55) return <DarkDoorway t={t} fig={1} />;
  if (t < K.hush) return <AmmaRoom t={t} talk={talkOf(t, 's6p4-amma2b')} z={1.35} cx={700} cy={1020} />;
  if (t < s('s6p4-jawab').start) return <DarkDoorway t={t} fig={0} />;
  if (t < K.hide) {
    const k = Math.floor(prog(t, s('s6p4-jawab').start, K.hide) * 4);
    return k === 0 ? <ColdThaali t={t} /> : k === 1 ? <ColdPapa t={t} /> : k === 2 ? <ThaaliUntouched t={t} /> : <WetHair t={t} />;
  }
  if (t < K.maa) return <HoldChutki t={t} eyes={0.6} hide={prog(t, K.hide + 0.1, K.hide + 0.7)} />;
  if (t < K.end) return <MaaDoor t={t} talk={talkOf(t, 's6p4-maa')} out={0.85 * prog(t, K.shrink, K.shrink + 1.2)} z={1 + prog(t, K.shrink, K.bell) * 0.08} />;
  return <TitleBg t={t} />;
};

// ---------- Sound ----------

const duck = (t: number) => {
  let d = 1;
  for (const g of tl.segments) if (!g.overlay) d = Math.min(d, interpolate(t, [g.start - 0.15, g.start, g.end, g.end + 0.3], [1, 0.55, 0.55, 1], clamp));
  return d;
};

// The urgent chant in the footage stays under the narration (so the misreading is clear), and rises after it.
const segVol = (id: string, t: number) => {
  if (id === 's6p4-chant-ff') return t < s('s6p4-ghuma2').end ? 0.35 : interpolate(t, [s('s6p4-ghuma2').end, s('s6p4-ghuma2').end + 0.4], [0.35, 1], clamp);
  if (id === 's6p4-chant-open') return 0.55 * interpolate(t, [0, 3.4, 6.0], [1, 0.6, 0], clamp);
  if (id === 's6p4-chant') return 0.55;
  if (id === 's6p4-chant-gali') return interpolate(t, [s(id).start, s(id).start + 0.8, w('s6p4-amma-niyam', 'अकेला'), w('s6p4-amma-niyam', 'अकेला') + 1.4], [0, 0.32, 0.32, 0], clamp);
  if (id === 's6p4-chant-door') return interpolate(t, [s(id).start, s(id).start + 0.6, s(id).end - 1.0, s(id).end], [0, 0.7, 0.7, 0], clamp);
  return 1;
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

const F = 'soundeffect/foley/';
const H = 'soundeffect/human/';
const I = 'soundeffect/impacts/';
const R = 'soundeffect/risers/';
const G = 'soundeffect/glitch/';
const P1 = 'story6/voiceover/part1/fx/';
const P3 = 'story6/voiceover/part3/fx/';
export const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {tl.segments.map((g) => (
        <Sequence key={g.id} from={Math.round(g.start * fps)} durationInFrames={Math.ceil(g.fileDuration * fps) + 3} layout="none" name={g.id}>
          <Html5Audio src={staticFile(g.file)} volume={(f: number) => segVol(g.id, g.start + f / fps)} />
        </Sequence>
      ))}
      {/* The score (Story 1 Part 1's recipe): a drone that climbs, an organ under the last act; pieces stop at every silence. */}
      <Score duck={duck}
        drone={[
          [K.dawn, K.foot, 0.1, 0.18], [JS1 + 1.5, K.night, 0.12, 0.2], [K.night, K.roof, 0.2, 0.32],
          [K.lane, K.room, 0.3, 0.3], [K.torch, K.sweep, 0.16, 0.34], [s('s6p4-jawab').start, K.shrink, 0.2, 0.42],
        ]}
        organ={[[s('s6p4-jawab').start, K.shrink, 0.12, 0.12]]} />
      {/* Frame 0 (and the seam): the lane's wind, the boy's bare feet running away; the red line: a sting. */}
      <Cue src="sound/ambience/scary-wind.mp3" at={0} until={K.hookCut + 0.3} vol={0.2} fadeOut={0.4} />
      <Cue src={`${F}walking-on-stones.mp3`} at={0} until={K.hookCut} vol={0.3} fadeOut={1.2} />
      <Cue bed src="sound/drones/drone-terror-ambience.mp3" at={0.2} until={K.title} vol={0.26} fadeIn={2} fadeOut={0.3} />
      <Cue src={`${G}tape-hiss.wav`} at={K.hookCut} until={K.title} vol={0.12} fadeIn={0.2} fadeOut={0.2} />
      <Cue src={`${G}rec-beep.wav`} at={K.hookCut + 0.1} vol={0.22} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.pop} vol={0.3} />
      <Cue src={`${I}sub-boom.wav`} at={K.pop} vol={0.32} />
      {/* Title. */}
      <Cue src={`${I}cinematic-whoosh-deep-impact.mp3`} at={K.title} vol={0.42} />
      <Cue src={`${I}sub-boom.wav`} at={K.title} vol={0.45} />
      <Cue src={`${P1}baans-charr.wav`} at={K.title + 0.1} vol={0.5} />
      {/* Dawn at the mod: cold wind, a far temple bell; the insert: the bier, the pole scraping. */}
      <Cue bed src="sound/ambience/soft-wind-interior.mp3" at={K.dawn} until={K.foot} vol={0.14} fadeIn={0.5} fadeOut={0.5} />
      <Cue src={`${F}temple-bell.wav`} at={K.dawn + 0.4} until={K.dawn + 3.5} vol={0.06} fadeOut={1.2} />
      <Cue src={`${P1}baans-charr.wav`} at={K.insert + 0.05} vol={0.5} />
      <Cue src={`${F}soil-shift.wav`} at={K.insert} until={K.insertEnd} vol={0.18} fadeOut={0.3} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={w('s6p4-premise', 'उसे चौथा')} vol={0.24} />
      <Cue src={`${F}laptop-click.wav`} at={s('s6p4-camera').end - 0.2} vol={0.3} />
      {/* The footage: the phone mic's hiss, the room tone; her eyes; the kundi; the picture dies (sound only). */}
      <Cue src={`${G}tape-hiss.wav`} at={K.foot} until={K.black} vol={0.14} loop fadeIn={0.2} fadeOut={0.1} />
      <Cue src="sound/ambience/dark-room-tone.mp3" at={K.foot} until={K.black} vol={0.18} fadeIn={0.3} fadeOut={0.1} />
      <Cue src={`${H}sleep-breathing.mp3`} at={K.foot} until={K.ir} vol={0.08} fadeIn={0.4} fadeOut={0.2} />
      <Cue src={`${I}sub-boom.wav`} at={K.foot + 0.15} vol={0.35} />
      <Cue src={`${F}razai-drag.wav`} at={K.foot + 0.5} until={K.foot + 1.3} vol={0.18} fadeOut={0.3} />
      <Cue src={`${F}old-door-lock.mp3`} at={K.kundi} vol={0.36} />
      <Cue src={`${F}creaky-door-open.mp3`} at={K.kundi + 0.4} until={K.kundi + 1.2} vol={0.18} fadeOut={0.3} />
      <Cue src={`${G}short-impact-static.mp3`} at={K.ir} vol={0.4} />
      <Cue src={`${P1}baans-charr.wav`} at={K.ir + 0.7} vol={0.45} />
      <Cue src="sound/ambience/scary-wind.mp3" at={K.ir} until={K.lens} vol={0.18} fadeIn={0.3} fadeOut={0.6} />
      <Cue src={`${G}glitch-static.mp3`} at={K.back - 0.1} until={K.back + 0.4} vol={0.3} fadeOut={0.2} />
      <Cue src={`${I}sub-boom.wav`} at={K.back} vol={0.32} />
      <Cue src={`${F}razai-drag.wav`} at={K.back} until={s('s6p4-maa-ff').start + 0.2} vol={0.16} loop fadeIn={0.2} fadeOut={0.3} />
      <Cue src={`${F}razai-drag.wav`} at={K.karvat} until={K.karvat + 0.8} vol={0.16} fadeOut={0.3} />
      <Cue src={`${H}child-breath.wav`} at={K.lens} until={K.black} vol={0.14} fadeIn={0.4} />
      {/* JS1: the click, the black glass, his breath; her plain voice (timeline, clean); 💥 on his turn, ringing. */}
      <Cue src={`${F}laptop-click.wav`} at={K.black} vol={0.35} />
      <Cue src={`${H}strong-breathing.mp3`} at={K.black + 0.1} until={JS1} vol={0.16} fadeIn={0.3} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={JS1} until={JS1 + 1.8} vol={0.9} fadeOut={0.7} />
      <Cue src={`${I}sub-boom.wav`} at={JS1} vol={0.55} />
      <Cue src={`${H}tinnitus-ring.wav`} at={JS1 + 0.2} until={JS1 + 1.1} vol={0.22} fadeOut={0.4} />
      <Cue bed src="sound/ambience/soft-wind-interior.mp3" at={JS1} until={K.night} vol={0.12} fadeIn={0.5} fadeOut={0.5} />
      <Cue src={`${F}wood-tak.wav`} at={w('s6p4-paanch', 'पाँच')} vol={0.18} />
      <Cue src={`${H}single-heartbeat.mp3`} at={s('s6p4-paanch').end - 0.3} vol={0.35} />
      {/* Night: the room, the lamp; the chewing above her cot, the ash; a crow at the wrong hour. */}
      <Cue src="sound/ambience/dark-room-tone.mp3" at={K.night} until={K.roof} vol={0.22} fadeIn={0.5} fadeOut={0.3} />
      <Cue bed src={`${F}diya-flame-flutter.wav`} at={K.night} until={K.climb} vol={0.1} loop fadeIn={0.4} fadeOut={0.3} />
      <Cue src={`${F}soil-shift.wav`} at={K.crunch} until={K.roof} vol={0.34} loop fadeIn={0.3} fadeOut={0.2} />
      <Cue src={`${F}frost-crackle.wav`} at={K.crunch + 0.3} until={K.roof} vol={0.14} fadeOut={0.3} />
      <Cue src={`${F}crow-caw.mp3`} at={K.crunch + 0.6} vol={0.16} />
      <Cue src={`${H}slow-heartbeat.mp3`} at={K.climb} until={K.roof + 0.2} vol={0.3} fadeIn={0.2} />
      {/* The roof: wind, the pyre smoke; the chewing stops; 1.8 s; ash on the cap — JS2 💥, the crows burst up. */}
      <Cue src="sound/ambience/scary-wind.mp3" at={K.roof} until={K.lane} vol={0.2} fadeIn={0.3} fadeOut={0.4} />
      <Cue src={`${F}dhuni-fire.wav`} at={K.roof} until={K.lane} vol={0.06} loop fadeIn={0.5} fadeOut={0.4} />
      <Cue src={`${H}strong-breathing.mp3`} at={K.roof + 0.1} until={K.roof + 1.2} vol={0.18} fadeOut={0.4} />
      <Cue src={`${F}frost-crackle.wav`} at={ASHFALL} until={JS2} vol={0.12} fadeIn={0.3} />
      <Cue src={`${R}horror-swish.mp3`} at={JS2 - 0.15} vol={0.35} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={JS2} until={JS2 + 2.0} vol={1} fadeOut={0.8} />
      <Cue src={`${I}sub-boom.wav`} at={JS2} vol={0.6} />
      <Cue src={`${F}wing-flaps.wav`} at={JS2 + 0.1} vol={0.6} />
      <Cue src={`${F}crow-caw.mp3`} at={JS2 + 0.25} vol={0.4} />
      <Cue src={`${F}raven-call.mp3`} at={JS2 + 0.5} vol={0.3} />
      <Cue src={`${H}tinnitus-ring.wav`} at={JS2 + 0.2} until={JS2 + 1.4} vol={0.24} fadeOut={0.5} />
      <Cue src="sound/drones/drone-terror-ambience.mp3" at={JS2 + 0.6} until={K.lane} vol={0.16} fadeIn={0.8} fadeOut={0.4} />
      <Cue src={`${F}soil-shift.wav`} at={s('s6p4-raakh').start + 0.4} until={s('s6p4-bhookh').start} vol={0.16} fadeOut={0.3} />
      {/* The lane (the chant, timeline); down the stairs; the room: her breathing, the far chant. */}
      <Cue src={`${P1}baans-charr.wav`} at={K.lane + 0.3} vol={0.4} />
      <Cue src={`${H}fast-heartbeat.mp3`} at={K.down} until={K.room + 0.3} vol={0.3} fadeIn={0.2} fadeOut={0.3} />
      <Cue src={`${F}slow-floorboard-creak.mp3`} at={K.down + 0.2} until={K.room} vol={0.2} fadeOut={0.3} />
      <Cue src="sound/ambience/dark-room-tone.mp3" at={K.room} until={DROP} vol={0.24} fadeIn={0.3} />
      <Cue src={`${H}child-breath.wav`} at={K.room} until={JS3} vol={0.14} fadeIn={0.4} />
      <Cue src={`${F}laptop-click.wav`} at={K.torch} vol={0.32} />
      <Cue src={`${I}sub-boom.wav`} at={K.quilt + 0.2} vol={0.45} />
      <Cue src={`${H}slow-heartbeat.mp3`} at={s('s6p4-dhaaga').end} until={JS3} vol={0.42} />
      {/* JS3 💥 the slice of a face; the phone drops (black, no ringing); the voice in the dark; the thread snaps. */}
      <Cue src={`${I}hard-horror-hit.mp3`} at={JS3} until={JS3 + 2.0} vol={1} fadeOut={0.8} />
      <Cue src={`${P1}hit-low.wav`} at={JS3} vol={0.7} />
      <Cue src={`${I}sub-boom.wav`} at={JS3} vol={0.6} />
      <Cue src={`${F}wood-tak.wav`} at={DROP + 0.05} vol={0.55} />
      <Cue src={`${F}earth-thud.wav`} at={DROP + 0.08} vol={0.35} />
      <Cue src="sound/drones/low-drone-loop.wav" at={DROP} until={K.pick} vol={0.18} loop fadeIn={0.4} fadeOut={0.2} />
      <Cue src={`${F}thread-pull.wav`} at={K.pick + 0.3} until={K.snap} vol={0.4} />
      <Cue src={`${F}steel-clink.wav`} at={K.snap} vol={0.4} />
      <Cue src={`${R}horror-swish.mp3`} at={K.snap + 0.1} vol={0.3} />
      <Cue src={`${H}fast-heartbeat.mp3`} at={K.up} until={K.amma + 0.4} vol={0.32} fadeOut={0.4} />
      {/* Amma: her lantern, the memory (the only music), cut dead; the rule; Chutki's eyes (sub-hit); the doorway. */}
      <Cue bed src={`${F}diya-flame-flutter.wav`} at={K.amma} until={s('s6p4-jawab').start} vol={0.12} loop fadeIn={0.4} fadeOut={0.4} />
      <Cue src="sound/ambience/dark-room-tone.mp3" at={K.amma} until={K.end} vol={0.18} fadeIn={0.5} fadeOut={0.4} />
      <Cue src={`${P3}tanpura-yaad.wav`} at={s('s6p4-amma1b').start - 0.3} until={s('s6p4-amma1b').end - 0.2} vol={0.26} fadeIn={0.6} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={w('s6p4-amma-niyam', 'वो पाँचवीं')} vol={0.22} />
      <Cue src={`${I}sub-boom.wav`} at={K.eyes + 0.3} vol={0.5} />
      <Cue src={`${H}single-heartbeat.mp3`} at={K.eyes + 0.35} vol={0.45} />
      <Cue src={`${H}tinnitus-ring.wav`} at={K.doorLook} until={K.hush} vol={0.07} fadeIn={0.3} fadeOut={0.4} />
      <Cue src={`${F}slow-floorboard-creak.mp3`} at={K.hush + 0.2} until={K.hush + 1.4} vol={0.25} fadeOut={0.3} />
      {/* The cold montage: a heartbeat under it. Maa at the door; Chutki hides her face. */}
      <Cue src={`${H}slow-heartbeat.mp3`} at={s('s6p4-jawab').start} until={K.shrink} vol={0.3} fadeIn={0.4} fadeOut={0.4} />
      <Cue bed src="sound/drones/suspense-mystery-bass.mp3" at={s('s6p4-jawab').start} until={K.bell} vol={0.14} fadeIn={0.8} fadeOut={0.3} />
      <Cue src={`${F}razai-drag.wav`} at={K.hide + 0.1} until={K.hide + 0.8} vol={0.2} fadeOut={0.3} />
      <Cue bed src={`${F}diya-flame-flutter.wav`} at={K.maa} until={K.shrink + 1.2} vol={0.16} loop fadeIn={0.3} fadeOut={0.3} />
      {/* Cliffhanger: the lamp dies down; 💥 the ghat bell with the hit, its ring is the after. */}
      <Cue src={`${R}flame-out-swoosh.mp3`} at={K.shrink + 0.3} vol={0.35} />
      <Cue src={`${F}temple-bell.wav`} at={K.bell} until={K.bell + 3.0} vol={0.75} fadeOut={1.4} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.bell} until={K.bell + 1.8} vol={1} fadeOut={0.8} />
      <Cue src={`${I}sub-boom.wav`} at={K.bell} vol={0.7} />
      {/* End card, then the seam: frame 0's lane wind and the running feet. */}
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.end + 0.2} until={END - LOOP} vol={0.08} loop fadeIn={0.8} fadeOut={0.3} />
      <Cue src="sound/ambience/scary-wind.mp3" at={END - LOOP - 0.3} until={END} vol={0.2} fadeIn={0.4} />
      <Cue src={`${F}walking-on-stones.mp3`} at={END - LOOP - 0.3} until={END} vol={0.25} fadeIn={0.3} />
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

const KandhePill: React.FC<{ opacity: number; n: number; hot: number; t: number; top?: number; size?: number }> = ({ opacity, n, hot, t, top = 290, size = 52 }) => (
  <div style={{ position: 'absolute', top, width: 1080, display: 'flex', justifyContent: 'center', opacity }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontFamily: FONT.caption, fontWeight: 800, fontSize: size, color: '#fff', padding: '6px 28px', borderRadius: 14, border: `4px solid ${RED}`, background: 'rgba(5,7,12,0.66)', textShadow: OUTLINE, letterSpacing: 1 }}>
      <span>कंधे {n}/4</span>
      <span style={{ display: 'flex', gap: 8 }}>
        {[0, 1, 2].map((k) => <span key={k} style={{ width: 22, height: 22, borderRadius: 11, boxSizing: 'border-box', background: k < n ? '#e9e5d8' : 'transparent', border: k < n ? 'none' : '3px solid #8a8a8a' }} />)}
        <span style={{ width: 22, height: 22, borderRadius: 11, border: `3px solid ${RED}`, boxSizing: 'border-box', background: `rgba(255,32,32,${0.2 + 0.5 * hot * (0.6 + 0.4 * Math.sin(t * 6))})`, boxShadow: `0 0 ${10 + 18 * hot}px rgba(255,40,40,${0.4 + 0.5 * hot})` }} />
      </span>
    </div>
  </div>
);

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  // Frame 0 (and the loop seam, without the red line): this part's hook, big; the recap tag while the recap plays.
  const q = t < K.end ? interpolate(t, [K.title - 0.2, K.title], [1, 0], clamp) : prog(t, END - LOOP, END - 0.2);
  if (q > 0) {
    const red = t < K.end ? interpolate(t, [K.pop - 0.05, K.pop + 0.12], [0, 1], clamp) : 0;
    const tag = t < K.end ? interpolate(t, [K.hookCut - 0.2, K.hookCut], [1, 0], clamp) : 1;
    if (tag > 0) els.push(<Pill key="pb" label="पिछले भाग में…" opacity={q * tag * 0.9} top={300} size={38} />);
    els.push(
      <div key="hp" style={{ ...text(32, '#cfd8e6'), top: 355, opacity: q * 0.8 }}>🎧 हेडफ़ोन लगाकर सुनें</div>,
      <div key="q1" style={{ ...text(86, '#f4f4f4', FONT.title), top: 405, opacity: q }}>आज रात…<br />फ़ोन का कैमरा<br />चालू करके सोना</div>,
    );
    if (red > 0) els.push(
      <div key="q2" style={{ ...text(76, RED, FONT.title), top: 770, opacity: q * red, textShadow: redGlow, transform: `scale(${1.2 - 0.2 * red})` }}>सुबह देखना…<br />रात को कौन उठा।</div>,
    );
  }
  // Title: ≤ 1.6 s with the night and the shoulders at their starting count (rule 7).
  if (t >= K.title && t < K.dawn) {
    const a = (d: number) => interpolate(t, [K.title + d, K.title + d + 0.2], [0, 1], clamp) * interpolate(t, [K.dawn - 0.15, K.dawn], [1, 0], clamp);
    els.push(
      <div key="t2" style={{ ...text(190, '#f4f4f4', FONT.title), top: 460, opacity: a(0), textShadow: redGlow, transform: `scale(${1 + (1 - a(0)) * 0.15})` }}>चौथा कंधा</div>,
      <div key="t3" style={{ ...text(64, '#ff3b3b'), top: 740, opacity: a(0.12), textShadow: redGlow }}>PART 4</div>,
      <Pill key="t4" label="🔴 रात 4/5" opacity={a(0.24)} top={840} red size={50} />,
      <KandhePill key="t5" t={t} n={3} opacity={a(0.36)} hot={0.6} top={950} size={50} />,
    );
  }
  // The insert: the bier on three shoulders.
  const k1 = fade(t, K.insert, K.insertEnd, 0.2);
  if (k1 > 0) els.push(<KandhePill key="k1" t={t} n={3} opacity={k1} hot={1} />);
  // Her fingers: रात 1/5 … 4/5; then the relief: 4/5, one night left.
  if (t >= s('s6p4-paanch').start + 0.3 && t < K.go) {
    const n = Math.min(4, 1 + Math.floor(4 * prog(t, s('s6p4-paanch').start + 0.3, s('s6p4-paanch').end - 0.5)));
    els.push(<Pill key="f1" label={`🔴 रात ${n}/5`} opacity={fade(t, s('s6p4-paanch').start + 0.3, K.go, 0.2)} top={300} red size={54} />);
  }
  const b1 = fade(t, K.go, s('s6p4-baaki').end + 0.6, 0.25);
  if (b1 > 0) els.push(
    <Pill key="b1" label="🔴 रात 4/5" opacity={b1} top={300} red size={54} />,
    <div key="b2" style={{ ...text(42, '#f4f4f4'), top: 395, opacity: b1 }}>एक रात बाकी</div>,
  );
  // The night clock while he keeps watch.
  const n1 = fade(t, K.night + 0.2, K.climb, 0.3);
  if (n1 > 0) els.push(<Pill key="n1" label="🔴 रात 4/5" opacity={n1 * 0.85} top={290} red size={44} />);
  // Amma's rule: the same words she speaks, written.
  const r1 = fade(t, K.niyam + 0.2, K.eyes + 0.2, 0.3);
  const r2 = fade(t, w('s6p4-amma-niyam', 'और प्रेत'), K.eyes + 1.4, 0.25);
  if (r1 > 0) els.push(
    <div key="r1" style={{ ...text(62, '#f4f4f4', FONT.title), top: 1240, opacity: r1 }}>जिसे जाने न दिया जाए…<br />वो पाँचवीं रात प्रेत बन जाता है।</div>,
  );
  if (r2 > 0) els.push(<div key="r2" style={{ ...text(72, RED, FONT.title), top: 1420, opacity: r2, textShadow: redGlow }}>और प्रेत… अकेला नहीं जाता।</div>);
  // The cliffhanger: रात 4/5 flips to 5/5 on the bell.
  if (t >= K.shrink && t < K.end) {
    const flip = t >= K.bell;
    const pop = flip ? 1 + 0.3 * (1 - prog(t, K.bell, K.bell + 0.35)) : 1;
    els.push(<div key="c1" style={{ position: 'absolute', inset: 0, transform: `scale(${pop})`, transformOrigin: '540px 330px' }}><Pill label={flip ? '🔴 रात 5/5' : '🔴 रात 4/5'} opacity={prog(t, K.shrink, K.shrink + 0.4)} top={300} red size={flip ? 64 : 52} /></div>);
  }
  // End card (rule 13): the comment question, the night, PART 5 teaser, the handle, FOLLOW.
  if (t >= K.end) {
    const out = 1 - prog(t, END - LOOP - 0.4, END - LOOP);
    const a = (d: number, len = 0.4) => interpolate(t, [K.end + d, K.end + d + len], [0, 1], clamp) * out;
    els.push(
      <div key="e0" style={{ ...text(60, '#f4f4f4', FONT.title), top: 320, opacity: a(0.1) }}>पापा ने माँ को</div>,
      <div key="e1" style={{ ...text(70, RED, FONT.title), top: 400, opacity: a(0.35), textShadow: redGlow }}>कभी जवाब क्यों नहीं दिया?</div>,
      <div key="e2" style={{ ...text(44, '#cfd8e6'), top: 515, opacity: a(0.7) }}>कमेंट करो 👇</div>,
      <Pill key="e3" label="🔴 रात 4/5 → 5/5" opacity={a(1.0)} top={615} red size={50} />,
      <div key="nx" style={{ position: 'absolute', top: 760, left: 60, width: 960, opacity: a(1.4) }}>
        <div style={{ ...text(100, RED, FONT.title), position: 'relative', left: 0, textShadow: redGlow }}>PART 5 में…</div>
        <div style={{ ...text(74, '#f4f4f4', FONT.title), position: 'relative', left: 0, marginTop: 6 }}>किसकी चिता…<br />चार दिन पहले जल चुकी है?</div>
      </div>,
      <div key="e4" style={{ ...text(60), top: 1160, opacity: a(2.0) }}>@hauntedtoons.horror</div>,
      <div key="e5" style={{ position: 'absolute', top: 1260, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(2.3) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 48, color: '#fff', padding: '10px 36px', border: `4px solid ${RED}`, background: 'rgba(208,32,42,0.25)', textShadow: OUTLINE }}>FOLLOW करो · ताकि PART 5 मिस न हो</div>
      </div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<Brand /></AbsoluteFill>;
};

// Grades: the dawn stays blue and dark (rules 5/12); the night-vision, the roof's moon and Amma's lamp held down.
export const grade = (t: number) => {
  if (t >= K.dawn && t < K.insert) return 'brightness(0.85) saturate(0.8)';
  if (t >= K.amma && t < K.hush) return 'brightness(0.8)';
  return 'none';
};

// ---------- Composition ----------

// silent: picture only (the YouTube cut's blurred side fill draws a second, muted copy).
export const S6Part4: React.FC<{ silent?: boolean }> = ({ silent = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const inW = (a: number, b: number) => t >= a && t < b;
  const shake = inW(JS1, JS1 + 0.35) ? 26
    : inW(JS2, JS2 + 0.35) ? 30
      : inW(JS3, DROP + 0.1) ? 30
        : inW(K.bell, K.bell + 0.35) ? 24
          : inW(K.back, K.lens) ? 3
            : 2.5;
  const quiet = inW(K.roof + 1.0, JS2) || inW(s('s6p4-dhaaga').end, JS3) || inW(K.black, JS1); // held breath: the camera stops too
  const capsOff = inW(K.title, K.dawn) || inW(JS1 - 0.05, JS1 + 0.6) || inW(JS2 - 0.05, JS2 + 0.6) || inW(JS3 - 0.05, DROP + 0.3) || inW(K.niyam, K.eyes + 1.4) || t >= K.bell - 0.05;
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <Flicker amount={0.04}>
        <Camera progress={0} zoom={[1.03, 1.03]} shake={quiet ? 0.6 : shake}>
          <AbsoluteFill style={{ filter: grade(t) }}>
            <svg width={1080} height={1920} viewBox="0 0 1080 1920"><Shot t={t} frame={Math.floor(t * 30)} /></svg>
          </AbsoluteFill>
        </Camera>
      </Flicker>
      <ColorFlash t={t} at={K.pop} color="#ff2020" peak={0.2} dur={0.3} />
      <ColorFlash t={t} at={JS1} color="#eef3ff" peak={0.35} dur={0.15} />
      <ColorFlash t={t} at={JS2} color="#d8d4cc" peak={0.4} dur={0.2} />
      <ColorFlash t={t} at={JS3} color="#eef3ff" peak={0.45} dur={0.2} />
      <ColorFlash t={t} at={K.bell} color="#8a0a10" peak={0.45} dur={0.25} />
      <Vignette strength={0.85} />
      <Grain opacity={0.08} />
      <Overlays t={t} />
      {!capsOff ? <Captions t={t} tl={tl} hidden={['s6p4-recap', 's6p4-hook2']} top={1540} /> : null}
      {silent ? null : <SoundDesign />}
    </AbsoluteFill>
  );
};
