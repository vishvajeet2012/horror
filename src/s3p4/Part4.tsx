// तेरह दिन — भाग 4/5 "वसीयत का सच" (days 8-10, the user's script), in काठ-छाप. Midnight: on Babuji's will a
// pen writes "क़ातिल" by itself — "जिसने मुझे मारा… उसे लगा था मैं सब भूल जाऊँगा?", a small wet hand on the
// paper; day 8: Ramesh's second key, his memory of the bolted door, a girl crying behind it, Babuji's
// "उसे वापस ले जा…", small wet footprints out from under it; day 9: Sunita went back that night — "वो
// बच्ची लौट आई है"; the mirror shows Babuji on his empty bed: "तो बाकी छह…" — ⚡ the scratched-face girl at
// his ear: "मेरा नाम वापस दो!"; day 10: forged signatures, his pen in Ramesh's pocket, his letter: "वो
// दुर्घटना नहीं थी"; dusk: "मैंने उसे नहीं मारा!" — ⚡ a child's shadow tears out of Amma's and lunges.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S3P4.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { prog } from '../lib/shot-utils';
import { PAPER, PrintFrame, RED, WoodDefs } from '../lib/wc';
import { Black, EndCards, FaceCut } from '../lib/wc-p1';
import { Soil } from '../lib/wc-p2';
import {
  Almirah, AlmirahClose, BabujiBed, DoorGap, EmptyBed, EmptyChairChinu, Envelope, FaceTears, GlassDrop, KitchenSunita, Letter, MirrorClose, MirrorCrack,
  MirrorRoom, MirrorScare, PenPocket, RameshDoor, ShadowLunge, SignCompare, TulsiDusk, WillDesk, WillReading,
} from '../lib/wc-p4';

const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg;
const END = tl.duration;
const ease = (p: number) => p * p * (3 - 2 * p);

const K = {
  khats: [0.4, 0.9, 1.4],
  writeA: 1.8,
  writeB: 5.6,
  print: s('s3p4-mara').end + 0.2,
  black: s('s3p4-mara').end + 1.6,
  title: s('s3p4-mara').end + 1.8,
  day8: s('s3p4-din8').start - 0.4,
  inside: s('s3p4-din8').start + 3.0,
  glint: s('s3p4-din8').end + 0.4,
  kamla1: s('s3p4-chabi').start - 0.2,
  ramesh1: s('s3p4-gaya').start - 0.2,
  kamla2: s('s3p4-bataya').start - 0.2,
  ramesh2: s('s3p4-rona').start - 0.2,
  chhan: [s('s3p4-rona').end + 0.25, s('s3p4-rona').end + 0.95],
  flash1: s('s3p4-rona').end + 1.3,
  knocks: [0.3, 0.85, 1.4, 1.95].map((d) => s('s3p4-rona').end + 1.3 + d),
  feet: s('s3p4-hansi').start - 0.2,
  flee: s('s3p4-bhaga').start,
  gap: s('s3p4-bhaga').start + 2.5,
  prints: s('s3p4-bhaga').end - 2.2,
  day9: s('s3p4-chhupaya').start - 0.9,
  cry: s('s3p4-wapas').start - 0.2,
  admit: s('s3p4-zinda').start - 0.2,
  flash2: s('s3p4-zinda').end + 0.3,
  sunita2: s('s3p4-kaunb').start - 0.15,
  whisper: s('s3p4-mitaya').start - 0.2,
  mirror0: s('s3p4-mitaya').end + 0.35,
  reflect: s('s3p4-mitaya').end + 2.0,
  emptyBed: s('s3p4-haath').start - 2.8,
  raise: s('s3p4-haath').start - 1.5,
  sunita3: s('s3p4-do').start - 0.15,
  smile: s('s3p4-do').end + 0.15,
  hush1: s('s3p4-chhe').end,
  js1: s('s3p4-naam').start - 0.25,
  crack: s('s3p4-naam').end + 0.15,
  day10: s('s3p4-vakil1').start - 2.0,
  sign: s('s3p4-vakil1').start + 3.2,
  pen: s('s3p4-vakil1').end + 0.2,
  vakil2: s('s3p4-vakil2').start - 0.1,
  env: s('s3p4-vakil2').end + 0.2,
  letter: s('s3p4-chitthi').start - 0.3,
  drop: s('s3p4-chitthi').end + 0.15,
  tulsi: s('s3p4-chitthi').end + 1.55,
  tkhats: [0.5, 1.1, 1.7, 2.3].map((d) => s('s3p4-chitthi').end + 1.55 + d),
  amma: s('s3p4-nahimara').start - 0.15,
  soil: s('s3p4-nahimara').end + 0.2,
  voice2: s('s3p4-darwaza').start - 0.1,
  js2: s('s3p4-cheekh').start - 0.45,
  dark2: s('s3p4-cheekh').end + 0.25,
  end1: s('s3p4-darte').start - 1.4,
  lastKhat: s('s3p4-darte').end + 0.6,
  end: s('s3p4-end').start - 0.2,
};
const pulse = (t: number, at: number[], len: number) => Math.max(0, ...at.map((a) => (t >= a && t < a + len ? 1 - (t - a) / len : 0)));
const inFlash = (t: number) => (t >= K.flash1 && t < K.day9) || (t >= K.flash2 && t < K.mirror0);

// ---------- Picture ----------

const Shot: React.FC<{ t: number }> = ({ t }) => {
  // Midnight: the will.
  if (t < K.black) return <WillDesk t={t} write={prog(t, K.writeA, K.writeB)} print={prog(t, K.print, K.print + 0.6)} push={prog(t, 0, K.black) * 0.6} />;
  if (t < K.day8) return <Black />;
  // Day 8: the almirah, the key, Ramesh's lie.
  if (t < K.inside) return <Almirah t={t} open={prog(t, K.day8 + 0.3, K.day8 + 1.6)} />;
  if (t < K.kamla1) return <AlmirahClose t={t} glint={pulse(t, [K.glint], 1.2)} push={prog(t, K.inside, K.kamla1)} />;
  if (t < K.ramesh1) return <FaceCut n={3} t={t} mood="stern" look={0.5} />;
  if (t < K.kamla2) return <FaceCut n={1} t={t} mood="guilty" look={-0.6} lookY={0.4} />;
  if (t < K.ramesh2) return <FaceCut n={3} t={t} mood="stern" look={0.6} />;
  if (t < K.flash1) return <FaceCut n={1} t={t} mood="worried" look={0} lookY={0.2} />;
  // That night: the bolted door.
  if (t < K.feet) return <RameshDoor t={t} knock={pulse(t, K.knocks, 0.25)} />;
  if (t < K.flee) return <DoorGap t={t} feet={ease(prog(t, K.feet, K.feet + 0.5))} />;
  if (t < K.gap) return <RameshDoor t={t} knock={0} flee={prog(t, K.flee, K.flee + 1.4)} />;
  if (t < K.day9) return <DoorGap t={t} prints={prog(t, K.prints, K.prints + 3.2)} />;
  // Day 9: Sunita.
  if (t < K.cry) return <KitchenSunita t={t} push={prog(t, K.day9, K.cry)} />;
  if (t < K.admit) return <FaceTears t={t} n={2} mood="guilty" tears={ease(prog(t, K.cry, K.admit - 0.5))} />;
  if (t < K.flash2) return <KitchenSunita t={t} push={1 - prog(t, K.admit, K.flash2) * 0.5} />;
  if (t < K.sunita2) return <BabujiBed t={t} push={prog(t, K.flash2, K.sunita2) * 0.25} />;
  if (t < K.whisper) return <FaceCut n={2} t={t} mood="worried" look={0.3} />;
  if (t < K.mirror0) return <BabujiBed t={t} push={0.55 + prog(t, K.whisper, K.mirror0) * 0.2} mood="worried" />;
  // The mirror.
  if (t < K.emptyBed) return <MirrorRoom t={t} slip={prog(t, K.mirror0 + 0.1, K.mirror0 + 1.5)} show={ease(prog(t, K.reflect - 0.4, K.reflect))} push={prog(t, K.reflect, K.emptyBed)} />;
  if (t < K.raise - 0.1) return <EmptyBed t={t} />;
  if (t < K.sunita3) return <MirrorClose t={t} raise={prog(t, K.raise, K.raise + 1.4)} push={prog(t, K.raise, K.sunita3) * 0.5} />;
  if (t < K.smile) return <FaceCut n={2} t={t} mood="scared" look={0} />;
  if (t < K.js1) return <MirrorClose t={t} raise={1} smile push={0.5 + prog(t, K.smile, K.hush1) * 0.5} />;
  if (t < K.crack) return <MirrorScare t={t} p={prog(t, K.js1, K.js1 + 0.4)} />;
  if (t < K.day10) return <MirrorCrack t={t} />;
  // Day 10: the will.
  if (t < K.sign) return <WillReading t={t} push={prog(t, K.day10, K.sign) * 0.3} />;
  if (t < K.pen) return <SignCompare t={t} lens={prog(t, K.sign + 0.3, K.sign + 1.2)} />;
  if (t < K.vakil2) return <PenPocket t={t} push={prog(t, K.pen, K.vakil2)} />;
  if (t < K.env) return <WillReading t={t} envelope push={0.3 + prog(t, K.vakil2, K.env) * 0.4} />;
  if (t < K.letter) return <Envelope t={t} open={prog(t, K.env + 0.3, K.env + 1.5)} />;
  if (t < K.drop) return <Letter t={t} push={prog(t, K.letter, K.drop)} />;
  if (t < K.tulsi) return <GlassDrop t={t} p={prog(t, K.drop, K.drop + 0.9)} />;
  // Dusk at the tulsi.
  if (t < K.amma) return <TulsiDusk t={t} sep={0} tremble={t > K.tkhats[3] ? 0.6 : 0} push={prog(t, K.tulsi, K.amma) * 0.15} />;
  if (t < K.soil) return <FaceTears t={t} n={5} mood="scared" tears={ease(prog(t, K.amma, K.soil - 0.4))} night />;
  if (t < K.voice2) return <Soil t={t} swell={ease(prog(t, K.soil, K.voice2))} marks={0} grab={0} />;
  if (t < K.js2) return <TulsiDusk t={t} sep={t < K.js2 - 1.2 ? prog(t, K.voice2, K.js2 - 1.2) * 0.35 : 0.35 + ease(prog(t, K.js2 - 1.2, K.js2)) * 0.65} tremble={1} push={0.15} />;
  if (t < K.dark2) return <ShadowLunge t={t} p={prog(t, K.js2, K.js2 + 0.4)} />;
  if (t < K.end1) return <Black />;
  // The last clue.
  if (t < K.end) return <EmptyChairChinu t={t} push={prog(t, K.end1, K.end)} />;
  return <EndCards t={t} />;
};

// ---------- Sound ----------

const duck = (t: number) => {
  let d = 1;
  for (const g of tl.segments) if (!g.overlay) d = Math.min(d, interpolate(t, [g.start - 0.15, g.start, g.end, g.end + 0.3], [1, 0.45, 0.45, 1], clamp));
  return d;
};
// Silences: after the pen stops, before his voice; two seconds after "तो बाकी छह…"; from the earth moving
// under the tulsi to the shadow's lunge.
const musicGate = (t: number) => {
  if (t > K.writeB && t < s('s3p4-mara').start) return interpolate(t, [K.writeB, K.writeB + 0.3], [1, 0], clamp);
  if (t > K.hush1 && t < K.crack + 0.8) return interpolate(t, [K.hush1, K.hush1 + 0.3], [1, 0], clamp);
  if (t > K.soil && t < K.dark2 + 0.8) return interpolate(t, [K.soil, K.soil + 0.4], [1, 0], clamp);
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

const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {tl.segments.map((g) => (
        <Sequence key={g.id} from={Math.round(g.start * fps)} durationInFrames={Math.ceil(g.fileDuration * fps) + 3} layout="none" name={g.id}>
          <Html5Audio src={staticFile(g.file)} />
        </Sequence>
      ))}
      {/* Music: best2 at midnight, best1 by day, best2 for the mirror, best1 for the will, best2 at dusk. */}
      <Cue bed src="sound/music/best2.mp3" at={0} until={K.day8 + 1} fadeOut={1} volAt={(t) => 0.2 * musicGate(t)} />
      <Cue bed src="sound/music/best1.mp3" at={K.day8} until={K.mirror0 + 1} fadeIn={1.2} fadeOut={1.2} volAt={(t) => 0.28 * musicGate(t)} />
      <Cue bed src="sound/music/best2.mp3" at={K.mirror0} until={K.day10 + 1} fadeIn={1.2} fadeOut={1.2} volAt={(t) => 0.22 * musicGate(t)} />
      <Cue bed src="sound/music/best1.mp3" at={K.day10} until={K.tulsi + 1} fadeIn={1.2} fadeOut={1.2} volAt={(t) => 0.26 * musicGate(t)} />
      <Cue bed src="sound/music/best2.mp3" at={K.tulsi} until={END} fadeIn={1.5} fadeOut={1.5} volAt={(t) => 0.22 * musicGate(t)} />
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={0} until={END} vol={0.3} loop fadeOut={1} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.flash1} until={K.day9} loop vol={0.16} fadeIn={0.8} fadeOut={0.6} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.flash2} until={K.crack} loop vol={0.16} fadeIn={0.8} fadeOut={0.1} />
      {/* Midnight: his khadaun, the pen scratching by itself, the silence, a drip from the wet hand. */}
      {K.khats.map((at, i) => <Cue key={`k${i}`} src="soundeffect/foley/wood-tak.wav" at={at} vol={0.6} />)}
      <Cue src="soundeffect/foley/pen-write.wav" at={K.writeA} until={K.writeB} vol={0.75} fadeOut={0.15} />
      <Cue src="soundeffect/foley/well-drip.wav" at={K.print + 0.2} vol={0.5} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.black} vol={0.6} />
      {/* Day 8: the almirah, the key; an anklet somewhere. */}
      <Cue src="soundeffect/foley/creaky-door-open.mp3" at={K.day8 + 0.3} vol={0.45} />
      <Cue src="soundeffect/foley/steel-clink.wav" at={K.glint} vol={0.35} />
      {K.chhan.map((at, i) => <Cue key={`c${i}`} src="soundeffect/foley/payal.wav" at={at} vol={0.45 - i * 0.1} />)}
      {/* That night: into the memory; knocking; behind the door a girl crying, his voice, a giggle; he runs;
          wet little steps. */}
      <Cue src="soundeffect/glitch/tape-hiss.wav" at={K.flash1} until={K.day9} vol={0.08} loop fadeIn={0.4} fadeOut={0.4} />
      <Cue src="soundeffect/risers/reverse-riser.wav" at={K.flash1 - 1.2} vol={0.3} />
      {K.knocks.map((at, i) => <Cue key={`n${i}`} src="soundeffect/foley/wood-tak.wav" at={at} vol={0.85} />)}
      <Cue src="soundeffect/foley/walking-on-stones.mp3" at={K.flee + 0.1} until={K.flee + 1.6} vol={0.35} fadeOut={0.3} />
      <Cue src="soundeffect/foley/footsteps-mud-puddle.mp3" at={K.prints} until={K.day9} vol={0.3} fadeOut={0.3} />
      {/* Day 9: her breathing as she confesses; into the second memory. */}
      <Cue src="soundeffect/foley/clock-tick-tock.mp3" at={K.day9} until={K.flash2} vol={0.2} fadeOut={0.4} />
      <Cue src="soundeffect/human/strong-breathing.mp3" at={K.cry} until={K.admit + 1} vol={0.2} fadeOut={0.5} />
      <Cue src="soundeffect/glitch/tape-hiss.wav" at={K.flash2} until={K.mirror0} vol={0.08} loop fadeIn={0.4} fadeOut={0.4} />
      <Cue src="soundeffect/risers/reverse-riser.wav" at={K.flash2 - 1.2} vol={0.3} />
      <Cue src="soundeffect/foley/diya-flame-flutter.wav" at={K.flash2} until={K.mirror0} vol={0.3} loop fadeOut={0.3} />
      {/* The mirror: the cloth, his slow breathing, a whisper under his words; ⚡ the scream, the glass cracking. */}
      <Cue src="soundeffect/risers/mysterious-swoosh.mp3" at={K.mirror0 + 0.2} vol={0.35} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={K.reflect - 0.2} vol={0.35} />
      <Cue src="soundeffect/human/sleep-breathing.mp3" at={K.emptyBed} until={s('s3p4-haath').start} vol={0.4} fadeOut={0.3} />
      <Cue src="soundeffect/human/whispers.mp3" at={s('s3p4-haath').start} until={K.hush1} vol={0.12} fadeOut={0.2} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.js1} until={K.crack} vol={1} fadeOut={0.1} />
      <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={K.js1} until={K.crack} vol={0.8} fadeOut={0.1} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.js1} vol={0.8} />
      <Cue src="soundeffect/glitch/glass-crack.wav" at={K.js1 + 0.1} vol={0.9} />
      <Cue src="soundeffect/glitch/glass-crack.wav" at={K.crack + 0.1} vol={0.5} />
      {/* Day 10: a clock while the lawyer reads; the envelope, the letter; the glass falling. */}
      <Cue src="soundeffect/foley/clock-tick-tock.mp3" at={K.day10} until={K.drop} vol={0.22} fadeOut={0.3} />
      <Cue src="soundeffect/foley/page-turn.wav" at={K.env + 0.3} vol={0.55} />
      <Cue src="soundeffect/foley/page-turn.wav" at={K.letter} vol={0.45} />
      <Cue src="soundeffect/foley/steel-clink.wav" at={K.drop + 0.7} vol={0.9} />
      <Cue src="soundeffect/foley/water-splash.mp3" at={K.drop + 0.65} until={K.tulsi} vol={0.4} fadeOut={0.3} />
      {/* Dusk: wind; his khadaun stopping right behind her; the earth heaving, an anklet in it; ⚡ the lunge. */}
      <Cue src="sound/ambience/soft-wind-interior.mp3" at={K.tulsi} until={K.soil} vol={0.3} loop fadeIn={0.5} fadeOut={0.2} />
      {K.tkhats.map((at, i) => <Cue key={`t${i}`} src="soundeffect/foley/wood-tak.wav" at={at} vol={0.35 + i * 0.15} />)}
      <Cue src="soundeffect/foley/soil-shift.wav" at={K.soil} vol={0.75} />
      <Cue src="soundeffect/foley/payal.wav" at={K.soil + 0.9} vol={0.45} />
      <Cue src="soundeffect/human/child-breath.wav" at={s('s3p4-darwaza').end + 0.1} vol={0.5} />
      <Cue src="soundeffect/risers/horror-swish.mp3" at={K.js2 - 0.3} vol={0.5} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.js2} until={K.dark2} vol={1} fadeOut={0.1} />
      <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={K.js2} until={K.dark2} vol={0.8} fadeOut={0.1} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.js2} vol={0.9} />
      {/* Night: crickets, one last khat. */}
      <Cue src="sound/ambience/night-crickets-loop.mp3" at={K.end1} until={END} vol={0.2} loop fadeIn={0.8} fadeOut={1} />
      <Cue src="soundeffect/foley/wood-tak.wav" at={K.lastKhat} vol={0.85} />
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
  const title = fade(t, K.title, K.day8 - 0.05, 0.3);
  if (title > 0) els.push(<div key="title" style={{ ...text(150, PAPER, FONT.title), top: 640, opacity: title }}>तेरह दिन<br /><span style={{ color: RED, fontSize: 84 }}>दिन 8 से 10</span></div>);
  els.push(
    <Stamp key="d8" t={t} a={K.day8 + 0.1} b={K.day8 + 2.6}>दिन 8</Stamp>,
    <Stamp key="f1" t={t} a={K.flash1 + 0.1} b={K.flash1 + 2.6}>उस रात</Stamp>,
    <Stamp key="d9" t={t} a={K.day9 + 0.1} b={K.day9 + 2.6}>दिन 9</Stamp>,
    <Stamp key="f2" t={t} a={K.flash2 + 0.1} b={K.flash2 + 2.4}>उस रात</Stamp>,
    <Stamp key="d10" t={t} a={K.day10 + 0.1} b={K.day10 + 2.6}>दिन 10</Stamp>,
    <Stamp key="sh" t={t} a={K.tulsi + 0.1} b={K.tulsi + 2.4}>शाम</Stamp>,
  );
  if (t >= K.end) {
    const a = (d: number, len = 0.5) => interpolate(t, [K.end + d, K.end + d + len], [0, 1], clamp);
    els.push(
      <div key="e1" style={{ ...text(84, PAPER, FONT.title), top: 270, opacity: a(0.1) }}>वो कौन था…</div>,
      <div key="e2" style={{ ...text(58, RED, FONT.title), top: 400, opacity: a(1.5) }}>और ग्यारह साल पुरानी मौत से उसका क्या रिश्ता था?</div>,
      <div key="e3" style={{ ...text(54, '#cfc6b4', FONT.title), top: 1250, opacity: a(2.6) }}>दिन 10 समाप्त — <span style={{ color: RED }}>3 दिन बाक़ी</span></div>,
      <div key="e4" style={{ ...text(44), top: 1355, opacity: a(3.1) }}>उस रात कौन जाग रहा था? रमेश, सुनीता, कमला या अम्मा? 👇</div>,
      <div key="e5" style={{ position: 'absolute', top: 1520, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(3.7) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 46, color: PAPER, padding: '12px 36px', border: `4px solid ${RED}`, background: 'rgba(210,42,30,0.22)', transform: `scale(${1 + Math.sin(t * 5) * 0.03})`, textShadow: OUTLINE }}>
          अंतिम भाग: दिन 11–13 · "आख़िरी हिसाब"
        </div>
      </div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}</AbsoluteFill>;
};

// ---------- Composition ----------

export const S3Part4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const shake = (t >= K.js1 && t < K.crack) || (t >= K.js2 && t < K.dark2) ? 34 : 2.5;
  return (
    <AbsoluteFill style={{ background: '#060505' }}>
      <Camera progress={0} zoom={[1.02, 1.02]} shake={shake}>
        <AbsoluteFill>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920">
            <WoodDefs frame={frame} />
            <g filter="url(#wcRough)"><Shot t={t} /></g>
            {/* Memories: a faint carved wash and a dark ring round the edge. */}
            {inFlash(t) && <g><rect width={1080} height={1920} fill="url(#wcT3)" opacity={0.14} />{[0, 1, 2, 3].map((k) => <ellipse key={k} cx={540} cy={960} rx={760 + k * 90} ry={1180 + k * 120} fill="none" stroke="#060505" strokeWidth={180} opacity={0.22} />)}</g>}
            <PrintFrame />
          </svg>
        </AbsoluteFill>
      </Camera>
      <ColorFlash t={t} at={K.js1} color={RED} peak={0.6} dur={0.4} />
      <ColorFlash t={t} at={K.js2} color={RED} peak={0.65} dur={0.45} />
      <ColorFlash t={t} at={K.reflect - 0.2} color={RED} peak={0.1} dur={0.2} />
      <Overlays t={t} />
      {t < K.end ? <Captions t={t} tl={tl} hidden={['s3p4-chitthi']} top={210} /> : null}
      <SoundDesign />
    </AbsoluteFill>
  );
};
