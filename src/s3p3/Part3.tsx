// तेरह दिन — भाग 3/5 "तुलसी के नीचे" (days 5-7, the user's script), in काठ-छाप. Midnight: Amma pressing the
// earth, a girl under it — "मुझे फिर से क्यों दबा रही हो?", three thuds; day 5: five little finger marks on
// Kamla's ankle, Ramesh with a spade, Amma blocking the tulsi, an anklet ringing inside it; the other anklet
// in Amma's trunk — "मेरी दूसरी पायल भी दे दो…"; day 6: a photo with the girl's face scratched out, white
// eyes open in it, ⚡ it screams; day 7: the school register, "आयु 7 वर्ष | मृत्यु दुर्घटना", Babuji's "उसका
// ज़िक्र कोई नहीं करेगा"; night 7: the khadaun walk up, a child's shadow behind Amma's on the wall —
// "मैं रोई थी ना?" — ⚡ it climbs to her ear: "फिर मुझे बचाया क्यों नहीं?!"; morning: big and small footprints.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S3P3.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { prog } from '../lib/shot-utils';
import { PAPER, PrintFrame, RED, WoodDefs } from '../lib/wc';
import { Black, DiyaOut, FaceCut } from '../lib/wc-p1';
import { EmptyBehind } from '../lib/wc-p2';
import {
  AmmaNight, AmmaRoom, AnkleMarks, Chaura, ChinuNight, EmptyCorner, HandsSoil, KamlaBox, Photo, PhotoScare, PhotoThrow, Register, ShadowWall, TrunkClose,
} from '../lib/wc-p3';

const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg;
const END = tl.duration;
const ease = (p: number) => p * p * (3 - 2 * p);

const K = {
  hands: 1.8,
  scratch: 0.8,
  voice0: s('s3p3-dabaa').start,
  shiver: s('s3p3-dabaa').end + 0.1,
  face0: s('s3p3-chup').start - 0.12,
  hush0: s('s3p3-chup').end + 0.1,
  thuds: [s('s3p3-chup').end + 0.5, s('s3p3-chup').end + 1.15, s('s3p3-chup').end + 1.8],
  black: s('s3p3-chup').end + 2.5,
  title: s('s3p3-chup').end + 2.7,
  day5: s('s3p3-din5').start - 0.4,
  kamla: s('s3p3-kkya').start - 0.15,
  amma1: s('s3p3-dabarehne').start - 0.2,
  spade: s('s3p3-khodunga').start - 1.4,
  block: s('s3p3-khodunga').end + 0.2,
  shout: s('s3p3-khabardar').start - 0.1,
  hush: s('s3p3-khabardar').end + 0.15,
  chhan: [s('s3p3-khabardar').end + 1.2, s('s3p3-khabardar').end + 2.1],
  room: s('s3p3-payal-n').start - 3.0,
  trunk: s('s3p3-payal-n').start - 0.3,
  lift: s('s3p3-payal-n').end + 0.4,
  giggle: s('s3p3-giggle').start - 0.1,
  whisper: s('s3p3-doosri').start - 0.1,
  turn: s('s3p3-doosri').end + 0.3,
  day6: s('s3p3-kaun').start - 3.0,
  photo: s('s3p3-kaun').start - 0.2,
  diya: s('s3p3-photo-n').end + 0.2,
  eyes: s('s3p3-cheekh').start - 3.9,
  musicOff1: s('s3p3-cheekh').start - 1.4,
  js1: s('s3p3-cheekh').start - 0.1,
  thrown: s('s3p3-cheekh').end + 0.1,
  day7: s('s3p3-cheekh').end + 1.2,
  read: s('s3p3-din7').start - 0.3,
  flip: s('s3p3-din7').end + 0.2,
  last: s('s3p3-zikr').start - 0.2,
  night: s('s3p3-zikr').end + 0.3,
  light: s('s3p3-zikr').end + 1.5,
  chinu1: s('s3p3-cdadaji').start - 0.2,
  freeze: s('s3p3-cdadaji').end + 0.05,
  chinu2: s('s3p3-yahi').start - 0.15,
  khadaun: s('s3p3-yahi').end + 0.2,
  turnA: s('s3p3-roi').start - 8.2,
  wall1: s('s3p3-roi').start - 6.2,
  behind: s('s3p3-roi').start - 3.8,
  wall2: s('s3p3-roi').start - 2.4,
  breath: s('s3p3-roi').start - 2.2,
  tears: s('s3p3-roi').end + 0.2,
  hush2: s('s3p3-maaf').end + 0.15,
  js2: s('s3p3-bachaya').start - 0.3,
  out: s('s3p3-bachaya').end + 0.1,
  dark: s('s3p3-bachaya').end + 1.3,
  dawn: s('s3p3-saaf').start - 3.0,
  chinu3: s('s3p3-lene').start - 1.6,
  end: s('s3p3-end').start - 0.2,
  wink: s('s3p3-end').end + 0.9,
};
const pulse = (t: number, at: number[], len: number) => Math.max(0, ...at.map((a) => (t >= a && t < a + len ? 1 - (t - a) / len : 0)));

// ---------- Picture ----------

const Shot: React.FC<{ t: number }> = ({ t }) => {
  // Midnight at the tulsi.
  if (t < K.hands) return <Chaura t={t} night soil={1} amma="kneel" press={1} push={prog(t, 0, K.hands) * 0.25} />;
  if (t < K.face0) return <HandsSoil t={t} press={t < K.voice0 ? 1 : 0} tremble={t >= K.shiver ? 1 : 0} scratch={t >= K.scratch && t < K.voice0 + 0.3 ? 1 : t >= K.voice0 + 0.3 ? 0.35 : 0} />;
  if (t < K.thuds[0] - 0.35) return <AmmaNight t={t} mood="scared" push={prog(t, K.face0, K.thuds[0])} />;
  if (t < K.black) return <Chaura t={t} night soil={1} thud={pulse(t, K.thuds, 0.35)} push={0.55} />;
  if (t < K.day5) return <Black />;
  // Day 5.
  if (t < K.kamla) return <AnkleMarks t={t} push={prog(t, K.day5, K.kamla)} />;
  if (t < K.amma1) return <FaceCut n={3} t={t} mood="worried" look={0.4} />;
  if (t < K.spade) return <FaceCut n={5} t={t} mood="stern" look={0} />;
  if (t < K.block) return <Chaura t={t} ramesh={prog(t, K.spade, K.spade + 0.9)} />;
  if (t < K.shout) return <Chaura t={t} ramesh={1} amma="block" ammaIn={ease(prog(t, K.block, K.block + 0.5))} />;
  if (t < K.hush) return <FaceCut n={5} t={t} mood="angry" look={-0.3} />;
  if (t < K.room) return <Chaura t={t} push={0.55 + prog(t, K.hush, K.room) * 0.25} rustle={pulse(t, K.chhan, 0.6)} />;
  // The other anklet.
  if (t < K.trunk) return <AmmaRoom t={t} />;
  if (t < K.giggle) return <TrunkClose t={t} lift={prog(t, K.lift, K.lift + 0.9)} push={prog(t, K.trunk, K.giggle) * 0.6} />;
  if (t < K.whisper) return <FaceCut n={2} t={t} mood="scared" look={0.95} />;
  if (t < K.turn) return <TrunkClose t={t} lift={1} push={0.8 + prog(t, K.whisper, K.turn) * 0.4} shake={1} />;
  if (t < K.day6) return <EmptyCorner t={t} />;
  // Day 6: the photograph.
  if (t < K.photo) return <KamlaBox t={t} />;
  if (t < K.diya) return <Photo t={t} held push={prog(t, K.photo, K.diya) * 0.35} />;
  if (t < K.js1) return <Photo t={t} held diya={ease(prog(t, K.diya, K.diya + 1.0))} push={0.35 + ease(prog(t, K.diya, K.js1)) * 0.65} eyes={ease(prog(t, K.eyes, K.eyes + 2.2))} />;
  if (t < K.thrown) return <PhotoScare t={t} p={prog(t, K.js1, K.js1 + 0.35)} />;
  if (t < K.day7) return <PhotoThrow t={t} p={prog(t, K.thrown, K.thrown + 0.7)} />;
  // Day 7: the register.
  if (t < K.flip) return <Register t={t} page="list" point={prog(t, K.day7 + 0.4, K.day7 + 1.4)} push={t < K.read ? prog(t, K.day7, K.read) * 0.25 : 0.25 + prog(t, K.read, K.flip) * 0.4} />;
  if (t < K.last) return <Register t={t} page="blank" flip={prog(t, K.flip, K.last - 0.1) * 2.4} />;
  if (t < K.night) return <Register t={t} page="last" push={prog(t, K.last, K.night) * 0.5} />;
  // Night 7.
  if (t < K.chinu1) return <Chaura t={t} night amma="kneel" diya={ease(prog(t, K.light, K.light + 0.5))} push={prog(t, K.night, K.chinu1) * 0.15} />;
  if (t < K.freeze) return <ChinuNight t={t} push={prog(t, K.chinu1, K.freeze)} />;
  if (t < K.chinu2) return <AmmaNight t={t} diya mood="blank" push={prog(t, K.freeze, K.chinu2)} />;
  if (t < K.khadaun) return <ChinuNight t={t} push={0.6 + prog(t, K.chinu2, K.khadaun) * 0.4} />;
  if (t < K.turnA) return <Chaura t={t} night amma="kneel" tremble={0.3} diya={1} khWalk={Math.min(3, t - K.khadaun)} />;
  if (t < K.wall1) return <ShadowWall t={t} child={1} fg />;
  if (t < K.behind) return <ShadowWall t={t} child={1} near={0} push={prog(t, K.wall1, K.behind) * 0.3} />;
  if (t < K.wall2) return <EmptyBehind t={t} />;
  if (t < K.tears) return <ShadowWall t={t} child={1} near={t < K.wall2 + 1.4 ? 0.75 : 1} push={0.3 + prog(t, K.wall2, K.tears) * 0.4} />;
  if (t < K.hush2) return <AmmaNight t={t} diya mood="scared" tears={ease(prog(t, K.tears, K.hush2 - 0.5))} push={prog(t, K.tears, K.hush2)} />;
  if (t < K.js2) return <ShadowWall t={t} child={1} near={1} push={0.7} />;
  if (t < K.out) return <ShadowWall t={t} child={1} near={1} push={0.7} climb={prog(t, K.js2, K.js2 + 0.22)} scream={prog(t, K.js2 + 0.22, K.js2 + 0.45)} />;
  if (t < K.dark) return <DiyaOut t={t} p={prog(t, K.out, K.out + 1.0)} />;
  if (t < K.dawn) return <Black />;
  // Morning: two kinds of footprints.
  if (t < K.chinu3) return <Chaura t={t} soil={0.6} khStand prints={prog(t, K.dawn + 0.6, K.dawn + 3.5)} push={prog(t, K.dawn, K.chinu3) * 0.3} />;
  if (t < K.end) return <Chaura t={t} soil={0.6} khStand prints={1} chinu push={0.1 + prog(t, K.chinu3, K.end) * 0.1} />;
  return (
    <g transform="translate(540 980) scale(0.8) translate(-540 -1020)">
      <Photo t={t} dim={0.3} push={prog(t, K.end, END) * 0.08} eyes={ease(prog(t, K.wink, K.wink + 0.15))} />
    </g>
  );
};

// ---------- Sound ----------

const duck = (t: number) => {
  let d = 1;
  for (const g of tl.segments) if (!g.overlay) d = Math.min(d, interpolate(t, [g.start - 0.15, g.start, g.end, g.end + 0.3], [1, 0.45, 0.45, 1], clamp));
  return d;
};
// Silences: the thuds under the earth; after Amma's "खबरदार!" (only the anklet in the tulsi); one second
// before the photo screams; nothing at all from "मुझे माफ़ कर दे" to the shadow's scream.
const musicGate = (t: number) => {
  if (t > K.hush0 && t < K.title) return interpolate(t, [K.hush0, K.hush0 + 0.3], [1, 0], clamp);
  if (t > K.hush - 0.1 && t < K.room) return interpolate(t, [K.hush - 0.1, K.hush + 0.1], [1, 0], clamp);
  if (t > K.musicOff1 && t < K.thrown + 0.6) return interpolate(t, [K.musicOff1, K.musicOff1 + 0.4], [1, 0], clamp);
  if (t > K.hush2 - 0.3 && t < K.out + 1.2) return interpolate(t, [K.hush2 - 0.3, K.hush2 + 0.2], [1, 0], clamp);
  return 1;
};

const Cue: React.FC<{ src: string; at: number; until?: number; vol?: number; fadeIn?: number; fadeOut?: number; loop?: boolean; volAt?: (t: number) => number; bed?: boolean }> = ({
  src, at, until, vol = 1, fadeIn = 0, fadeOut = 0, loop, volAt, bed,
}) => {
  const { fps } = useVideoConfig();
  const dur = until !== undefined ? Math.max(1, Math.round((until - at) * fps)) : undefined;
  const volume = (f: number) => {
    const local = f / fps, tAbs = at + local;
    let v = volAt ? volAt(tAbs) : vol;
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

const PAGE_FLIPS = [0, 1, 2].map((i) => K.flip + ((i * 0.7) / 2.4) * (K.last - 0.1 - K.flip));
const KHATS = [0, 1, 2, 3, 4, 5].map((i) => K.khadaun + 0.05 + i * 0.5);

const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {tl.segments.map((g) => (
        <Sequence key={g.id} from={Math.round(g.start * fps)} durationInFrames={Math.ceil(g.fileDuration * fps) + 3} layout="none" name={g.id}>
          <Html5Audio src={staticFile(g.file)} />
        </Sequence>
      ))}
      {/* Music: best2 for the cold open, best1 through the days, best2 again for the seventh night. */}
      <Cue bed src="sound/music/best2.mp3" at={0} until={K.day5 + 1} fadeOut={1} volAt={(t) => 0.2 * musicGate(t)} />
      <Cue bed src="sound/music/best1.mp3" at={K.day5} until={K.night + 1} fadeIn={1.2} fadeOut={1.2} volAt={(t) => 0.3 * musicGate(t)} />
      <Cue bed src="sound/music/best2.mp3" at={K.night} until={END} fadeIn={1.5} fadeOut={1.5} volAt={(t) => 0.22 * musicGate(t)} />
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={0} until={END} vol={0.3} loop fadeOut={1} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.night} until={K.out} loop vol={0.18} fadeIn={1} fadeOut={0.1} />
      {/* Midnight: crickets that stop, the earth pressed, scratching under it, three thuds. */}
      <Cue src="sound/ambience/night-crickets-loop.mp3" at={0} until={K.thuds[0] - 0.3} vol={0.22} loop fadeOut={0.1} />
      <Cue src="soundeffect/foley/soil-shift.wav" at={0.2} vol={0.5} />
      <Cue src="soundeffect/foley/nail-scratch.wav" at={K.scratch} until={K.voice0 + 0.4} vol={0.5} loop fadeOut={0.3} />
      {K.thuds.map((at, i) => <Cue key={`t${i}`} src="soundeffect/foley/earth-thud.wav" at={at} vol={0.85 + i * 0.075} />)}
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.thuds[2]} vol={0.5} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.black} vol={0.6} />
      {/* Day 5: crows; the spade; Amma steps in; the hush and the anklet ringing inside the tulsi. */}
      <Cue src="soundeffect/foley/crow-caw.mp3" at={K.day5 + 0.3} until={K.day5 + 2.5} vol={0.18} fadeOut={0.4} />
      <Cue src="soundeffect/foley/walking-on-stones.mp3" at={K.spade} until={K.spade + 1.2} vol={0.3} fadeOut={0.3} />
      <Cue src="soundeffect/foley/steel-clink.wav" at={K.spade + 0.6} vol={0.5} />
      <Cue src="soundeffect/risers/mysterious-swoosh.mp3" at={K.block} vol={0.3} />
      {K.chhan.map((at, i) => <Cue key={`c${i}`} src="soundeffect/foley/payal.wav" at={at} vol={0.65 - i * 0.1} />)}
      {/* The other anklet: the trunk, the anklet lifted, a giggle in the corner, her turn. */}
      <Cue src="soundeffect/foley/creaky-wood.mp3" at={K.room + 0.3} vol={0.35} />
      <Cue src="soundeffect/foley/payal.wav" at={K.lift + 0.6} vol={0.7} />
      <Cue src="soundeffect/foley/payal.wav" at={K.whisper + 0.3} vol={0.3} />
      <Cue src="soundeffect/risers/horror-swish.mp3" at={K.turn - 0.2} vol={0.35} />
      {/* Day 6: the box, the photo, the lamp, the eyes; ⚡ the scream; the photo thrown down. */}
      <Cue src="soundeffect/foley/creaky-wood.mp3" at={K.day6 + 0.2} vol={0.3} />
      <Cue src="soundeffect/foley/page-turn.wav" at={K.day6 + 1.2} vol={0.5} />
      <Cue src="soundeffect/foley/diya-ignite.wav" at={K.diya} vol={0.5} />
      <Cue src="soundeffect/foley/diya-flame-flutter.wav" at={K.diya} until={K.musicOff1} vol={0.35} loop fadeOut={0.3} />
      <Cue src="soundeffect/human/slow-heartbeat.mp3" at={K.eyes} until={K.musicOff1 + 0.3} vol={0.35} fadeOut={0.3} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.js1} until={K.thrown} vol={1} fadeOut={0.1} />
      <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={K.js1} until={K.thrown} vol={0.8} fadeOut={0.1} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.js1} vol={0.8} />
      <Cue src="soundeffect/foley/paper-rip.wav" at={K.js1 + 0.05} vol={0.9} />
      <Cue src="soundeffect/foley/page-turn.wav" at={K.thrown + 0.05} vol={0.6} />
      <Cue src="soundeffect/foley/wood-tak.wav" at={K.thrown + 0.65} vol={0.5} />
      {/* Day 7: the clock, the register's pages, his whisper. */}
      <Cue src="soundeffect/foley/clock-tick-tock.mp3" at={K.day7} until={K.night} vol={0.25} fadeOut={0.5} />
      <Cue src="soundeffect/foley/page-turn.wav" at={K.day7 + 0.2} vol={0.5} />
      {PAGE_FLIPS.map((at, i) => <Cue key={`p${i}`} src="soundeffect/foley/page-turn.wav" at={at} vol={0.55} />)}
      <Cue src="soundeffect/human/whispers.mp3" at={K.last} until={K.night} vol={0.15} fadeOut={0.4} />
      {/* Night 7: crickets, the lamp lit, his khadaun coming closer and stopping; the shadow; a child's
          breath behind her; ⚡ the scream; the lamp blown out. */}
      <Cue src="sound/ambience/night-crickets-loop.mp3" at={K.night} until={K.khadaun} vol={0.22} loop fadeIn={0.5} fadeOut={0.3} />
      <Cue src="soundeffect/foley/diya-ignite.wav" at={K.light} vol={0.5} />
      {KHATS.map((at, i) => <Cue key={`k${i}`} src="soundeffect/foley/wood-tak.wav" at={at} vol={0.3 + i * 0.1} />)}
      <Cue src="soundeffect/risers/mysterious-swoosh.mp3" at={K.turnA} vol={0.3} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={K.turnA + 0.5} vol={0.3} />
      <Cue src="soundeffect/risers/horror-swish.mp3" at={K.wall2 + 1.35} vol={0.25} />
      <Cue src="soundeffect/human/child-breath.wav" at={K.breath} vol={0.6} />
      <Cue src="soundeffect/risers/horror-swish.mp3" at={K.js2} vol={0.6} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.js2 + 0.2} until={K.out} vol={1} fadeOut={0.1} />
      <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={K.js2 + 0.2} until={K.out} vol={0.8} fadeOut={0.1} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.js2 + 0.2} vol={0.9} />
      <Cue src="soundeffect/risers/flame-out-swoosh.mp3" at={K.out + 0.1} vol={0.5} />
      {/* Morning; the photo's eyes open once more at the very end. */}
      <Cue src="soundeffect/foley/crow-caw.mp3" at={K.dawn + 0.3} until={K.dawn + 2.6} vol={0.2} fadeOut={0.4} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={K.wink} vol={0.35} />
    </>
  );
};

// ---------- Text ----------

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';
const text = (size: number, color = PAPER, font = FONT.caption): React.CSSProperties => ({
  position: 'absolute', left: 60, width: 960, textAlign: 'center', fontFamily: font, fontWeight: font === FONT.caption ? 800 : 400,
  fontSize: size, lineHeight: 1.25, color, textShadow: OUTLINE,
});
const fade = (t: number, a: number, b: number, f = 0.25) => interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);
const Stamp: React.FC<{ t: number; a: number; b: number; children: React.ReactNode }> = ({ t, a, b, children }) => (
  <div style={{ position: 'absolute', top: 90, width: 1080, display: 'flex', justifyContent: 'center', opacity: fade(t, a, b, 0.3) }}>
    <div style={{ fontFamily: FONT.title, fontSize: 56, color: PAPER, padding: '4px 34px', border: `4px solid ${PAPER}`, background: '#060505', textShadow: OUTLINE }}>{children}</div>
  </div>
);

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  const title = fade(t, K.title, K.day5 - 0.05, 0.3);
  if (title > 0) els.push(<div key="title" style={{ ...text(150, PAPER, FONT.title), top: 640, opacity: title }}>तेरह दिन<br /><span style={{ color: RED, fontSize: 84 }}>दिन 5 से 7</span></div>);
  els.push(
    <Stamp key="d5" t={t} a={K.day5 + 0.1} b={K.day5 + 2.6}>दिन 5</Stamp>,
    <Stamp key="sh" t={t} a={K.room + 0.1} b={K.room + 2.4}>उसी शाम</Stamp>,
    <Stamp key="d6" t={t} a={K.day6 + 0.1} b={K.day6 + 2.6}>दिन 6</Stamp>,
    <Stamp key="d7" t={t} a={K.day7 + 0.1} b={K.day7 + 2.6}>दिन 7</Stamp>,
    <Stamp key="n7" t={t} a={K.night + 0.1} b={K.night + 2.6}>सातवीं रात</Stamp>,
  );
  if (t >= K.end) {
    const a = (d: number, len = 0.5) => interpolate(t, [K.end + d, K.end + d + len], [0, 1], clamp);
    els.push(
      <div key="e1" style={{ ...text(84, PAPER, FONT.title), top: 190, opacity: a(0.1) }}>बच्ची कौन थी?</div>,
      <div key="e2" style={{ ...text(60, RED, FONT.title), top: 310, opacity: a(1.4) }}>और बाबूजी उससे इतना क्यों डरते थे?</div>,
      <div key="e3" style={{ ...text(54, '#cfc6b4', FONT.title), top: 1440, opacity: a(2.6) }}>दिन 7 समाप्त — <span style={{ color: RED }}>6 दिन बाक़ी</span></div>,
      <div key="e4" style={{ ...text(44), top: 1545, opacity: a(3.1) }}>दीदी बदला लेने आई है… या इंसाफ़ माँगने? कमेंट करो 👇</div>,
      <div key="e5" style={{ position: 'absolute', top: 1700, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(3.7) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 46, color: PAPER, padding: '12px 36px', border: `4px solid ${RED}`, background: 'rgba(210,42,30,0.22)', transform: `scale(${1 + Math.sin(t * 5) * 0.03})`, textShadow: OUTLINE }}>
          अगला भाग: दिन 8–10 · "वसीयत का सच"
        </div>
      </div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}</AbsoluteFill>;
};

// ---------- Composition ----------

export const S3Part3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const shake = (t >= K.js1 && t < K.thrown) || (t >= K.js2 && t < K.out) ? 34 : t >= K.thuds[0] && t < K.black ? 4 + pulse(t, K.thuds, 0.3) * 22 : 2.5;
  return (
    <AbsoluteFill style={{ background: '#060505' }}>
      <Camera progress={0} zoom={[1.02, 1.02]} shake={shake}>
        <AbsoluteFill>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920">
            <WoodDefs frame={frame} />
            <g filter="url(#wcRough)"><Shot t={t} /></g>
            <PrintFrame />
          </svg>
        </AbsoluteFill>
      </Camera>
      <ColorFlash t={t} at={K.js1} color={RED} peak={0.6} dur={0.4} />
      <ColorFlash t={t} at={K.js2 + 0.2} color={RED} peak={0.65} dur={0.45} />
      <ColorFlash t={t} at={K.wink} color={RED} peak={0.1} dur={0.2} />
      <Overlays t={t} />
      {t < K.end ? <Captions t={t} tl={tl} hidden={['s3p3-zikr']} top={210} /> : null}
      <SoundDesign />
    </AbsoluteFill>
  );
};
