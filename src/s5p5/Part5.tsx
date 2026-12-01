// उतारा — PART 5 "सातवाँ फेरा" (HauntedToons) — FINALE. Recap: alta on his feet, the veil lifting on Bua's smile
// ⚡. Hook: "आज सातवाँ फेरा है। गुड्डी का भी… और मेरा भी।" over the night mandap. The Ojha, awake, finishes the
// rule: "…जिन हाथों ने उतारी… उन्हीं हाथों में।" — Bua's hands. The mandap: shehnai, mantras, the fire; his feet
// turn toward the crossroads by themselves, her humming at his ear, her in the dark corner holding the chunri;
// he grabs a mandap pole, his hand slips. In her sixth phera Guddi turns — and runs to him: "भैया, मत
// छोड़ना!" The tug of war to Bua; Bua backs away, "नहीं… नहीं…"; "माँ… अपने हाथ खोलो।"; he opens her fingers
// one by one, the doll's face turns to her by itself; the doll in her hands, smiling — three seconds of
// nothing; "अंकित… ये तूने क्या किया…"; the chunri leaves his wrist and winds round hers. The seventh phera,
// only Guddi's. Dawn: the vidaai, the real "शुक्रिया भैया।"; his wrist clean; Bua nowhere. The crossroads:
// Bua walking pheras round the peepal with her — फेरे 7/7 — they stop, turn: the same smile ⚡. Last frame:
// a new utaara, "अगला कौन?". "उतारा कभी ख़त्म नहीं होता… बस किसी और का हो जाता है।"
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S5P5.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { RED } from '../lib/ut';
import { Black, EndBg, TitleBg } from '../lib/ut-p1';
import { OjhaClose, TempleDusk, WristGrab } from '../lib/ut-p3';
import { AltaFeet, BuaGrin, GhoonghatLift, WristLine } from '../lib/ut-p4';
import {
  AnkitDawn, AnkitFire, BuaDoll, BuaFire, BuaHands, BuaPhere, ChunriSwap, CornerGhoonghat, DollTurn, DoliDawn, EmptyMandap, FeetDrag, FingersOpen,
  GuddiBride, KhambaSlip, MandapNight, NewUtaara, TugWar, TwinFaces,
} from '../lib/ut-p5';

const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg, w = tl.word;
const END = tl.duration;
const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const LOOP = 0.6; // last seconds: fade back into the frame-0 shot (loop seam, AGENTS.md retention rules)
const talkOf = (t: number, ...ids: string[]) => (ids.some((id) => t >= s(id).start && t < s(id).end) ? 1 : 0);

const K = {
  lift: s('u5-recap2').start - 0.2,
  grin: s('u5-recap2').start + 1.2,
  grinEnd: s('u5-recap2').start + 1.8,
  hook: s('u5-hook').start - 0.6,
  title: s('u5-hook').end + 0.35,
  temple: s('u5-hosh').start - 0.5,
  grip: w('u5-hosh', 'उन्होंने मेरा') - 0.1,
  ojha: s('u5-ojha').start - 0.3,
  hands: w('u5-ojha', 'जिन हाथों') - 0.1,
  ankit: s('u5-haath').start - 0.3,
  buaHands: w('u5-haath', 'बुआ के') - 0.1,
  mandap: s('u5-haath').end + 0.4,
  feet: s('u5-pair').start - 0.1,
  corner: s('u5-gun').start - 0.1,
  pull: s('u5-khamba').start - 0.1,
  drag: w('u5-khamba', 'मैंने मंडप') - 0.1,
  khamba: w('u5-khamba', 'खंभा') - 0.25,
  slip: w('u5-khamba', 'हाथ फिसल'),
  turn: s('u5-khamba').end + 0.2,
  guddiTurn: s('u5-khamba').end + 0.9,
  run: s('u5-khamba').end + 1.5,
  tug: s('u5-guddi1').start - 0.25,
  bua: s('u5-nahi').start - 0.4,
  guddi2: s('u5-guddi2').start - 0.15,
  fingers: s('u5-ungli').start - 0.1,
  open: w('u5-ungli', 'की उँगलियाँ'),
  opened: s('u5-ungli').end + 0.3,
  dollTurn: s('u5-ungli').end + 0.4,
  place: s('u5-ungli').end + 1.7,
  kya: s('u5-kya').start - 0.2,
  swap: s('u5-chunri').start - 0.1,
  unwind: w('u5-chunri', 'चुनरी खुली'),
  phera7: s('u5-chunri').end + 0.4,
  vidaai: s('u5-uska').end + 0.6,
  ankitDawn: s('u5-sach').start - 0.2,
  wristClean: s('u5-nishaan').start - 0.2,
  empty: w('u5-nishaan', 'पर बुआ') - 0.1,
  cross: s('u5-lauti').start - 1.8,
  count: s('u5-lauti').start - 1.0,
  stop: s('u5-lauti').end + 0.5,
  jump: s('u5-hansi').start,
  jumpEnd: s('u5-hansi').start + 1.5,
  utaara: s('u5-cta').start - 3.2,
  end: s('u5-cta').end + 0.5,
};
// The pheras: well into the sixth when Guddi stops and turns; the seventh after the chunri has gone to Bua.
const phereAt = (t: number) => (t < K.mandap ? 4.5 + (t - K.hook) * 0.07 : t < K.turn ? 4.9 + (t - K.mandap) * 0.07 : 6.0 + (t - K.phera7) * 0.12);
const PHERE_TURN = phereAt(K.turn - 0.001);
// Bua and her round the peepal: one circle in ~7s, arriving in front of the tree as they stop.
const crossAngle = (t: number) => Math.PI / 2 - (K.stop - t) * 0.9;
// The fingers coming open: four of them, one at a time.
const FINGERS = Array.from({ length: 4 }).map((_, i) => K.open + ((i + 1) / 4) * (K.opened - K.open) - 0.05);

// ---------- Picture ----------

const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t < K.lift) return <AltaFeet t={t} paint={0.55 + prog(t, 0, K.lift) * 0.45} />;
  if (t < K.grin) return <GhoonghatLift t={t} lift={0.3 + prog(t, K.lift, K.grin - 0.15) * 0.88} />;
  if (t < K.grinEnd) return <BuaGrin t={t} />;
  if (t < K.hook) return <Black />;
  if (t < K.title) return <MandapNight t={t} phere={phereAt(t)} z={1.05 + prog(t, K.hook, K.title) * 0.12} />;
  if (t < K.temple) return <TitleBg t={t} p={prog(t, K.title, K.temple)} />;
  if (t < K.grip) return <TempleDusk t={t} p={prog(t, K.temple, K.grip)} />;
  if (t < K.ojha) return <WristGrab t={t} jitter={0} />;
  if (t < K.ankit) return <OjhaClose t={t} talk={talkOf(t, 'u5-ojha')} z={1 + prog(t, K.hands, K.ankit) * 0.2} />;
  if (t < K.buaHands) return <AnkitFire t={t} bokeh={false} look={0.2} />;
  if (t < K.mandap) return <BuaHands t={t} p={prog(t, K.buaHands, K.mandap)} />;
  // The mandap.
  if (t < K.feet) return <MandapNight t={t} phere={phereAt(t)} z={1 + prog(t, K.mandap, K.feet) * 0.06} />;
  if (t < K.corner) return <FeetDrag t={t} turn={prog(t, K.feet + 0.6, s('u5-pair').end)} drag={0} />;
  if (t < K.pull) return <CornerGhoonghat t={t} tug={prog(t, K.corner + 0.3, K.corner + 0.6) * (1 - prog(t, K.corner + 1.2, K.pull))} />;
  if (t < K.drag) return <AnkitFire t={t} eyes="wide" look={-0.6} pull={0.5 + prog(t, K.pull, K.drag) * 0.4} />;
  if (t < K.khamba) return <FeetDrag t={t} turn={1} drag={prog(t, K.drag, K.khamba + 0.4)} />;
  if (t < K.turn) return <KhambaSlip t={t} slip={prog(t, K.slip - 0.2, s('u5-khamba').end)} />;
  // Her sixth phera: she stops… turns… runs.
  if (t < K.guddiTurn) return <MandapNight t={t} phere={PHERE_TURN} look={1} z={1.15} cx={540} cy={1150} />;
  if (t < K.tug) return <GuddiBride t={t} look={t < K.run ? -0.9 : 0} run={prog(t, K.run, K.tug)} />;
  if (t < K.bua) return <TugWar t={t} p={prog(t, K.tug, K.bua)} talk={talkOf(t, 'u5-guddi1')} />;
  if (t < K.guddi2) return <BuaFire t={t} talk={talkOf(t, 'u5-nahi')} back={prog(t, K.bua, K.guddi2)} shake={1} />;
  if (t < K.fingers) return <GuddiBride t={t} talk={talkOf(t, 'u5-guddi2')} cry={1} look={0.5} />;
  if (t < K.dollTurn) return <FingersOpen t={t} open={FINGERS.filter((a) => t >= a).length / 4} />;
  if (t < K.place) return <DollTurn t={t} look={prog(t, K.dollTurn + 0.2, K.dollTurn + 1.1)} />;
  if (t < K.kya) return <BuaDoll t={t} place={prog(t, K.place, K.place + 0.8)} smile={prog(t, K.place + 1.4, K.place + 2.3)} />;
  if (t < K.swap) return <BuaFire t={t} talk={talkOf(t, 'u5-kya') * 0.5} cry={0.4} lookY={0.9} joined={false} doll={1} />;
  if (t < K.phera7) return <ChunriSwap t={t} p={prog(t, K.unwind, s('u5-chunri').end)} />;
  if (t < K.vidaai) return <MandapNight t={t} phere={phereAt(t)} buaChunri={1} z={1.08} />;
  // Dawn.
  if (t < K.ankitDawn) return <DoliDawn t={t} part={prog(t, K.vidaai + 0.4, K.vidaai + 1.8)} talk={talkOf(t, 'u5-shukriya')} />;
  if (t < K.wristClean) return <AnkitDawn t={t} />;
  if (t < K.empty) return <WristLine t={t} mark={1 - prog(t, K.wristClean + 0.3, w('u5-nishaan', 'मिट गया') + 0.5)} p={prog(t, K.wristClean, K.empty)} />;
  if (t < K.cross) return <EmptyMandap t={t} p={prog(t, K.empty, K.cross)} />;
  // The crossroads.
  if (t < K.jump) return <BuaPhere t={t} a={crossAngle(Math.min(t, K.stop))} turn={prog(t, K.stop + 0.3, K.stop + 1.1)} z={1 + prog(t, K.stop, K.jump) * 0.25} />;
  if (t < K.jumpEnd) return <TwinFaces t={t} p={prog(t, K.jump, K.jumpEnd)} />;
  if (t < K.utaara) return <Black />;
  if (t < K.end) return <NewUtaara t={t} p={prog(t, K.utaara + 0.8, s('u5-cta').start + 2)} />;
  // Loop: the last beat is frame 0 again, so the reel flows straight back into its start.
  if (t >= END - LOOP) return (
    <g>
      <AltaFeet t={t} paint={0.55} />
      <rect width={1080} height={1920} fill="#05070c" opacity={1 - prog(t, END - LOOP, END - 0.2)} />
    </g>
  );
  return <EndBg t={t} />;
};

// ---------- Sound ----------

// Everything goes quiet while the doll lies in Bua's hands.
const hush = (t: number) => interpolate(t, [K.place - 0.1, K.place + 0.25, K.kya - 0.4, K.kya + 1], [1, 0, 0, 1], clamp);
const duck = (t: number) => {
  let d = 1;
  for (const g of tl.segments) if (!g.overlay) d = Math.min(d, interpolate(t, [g.start - 0.15, g.start, g.end, g.end + 0.3], [1, 0.55, 0.55, 1], clamp));
  return d;
};

const Cue: React.FC<{ src: string; at: number; until?: number; vol?: number; fadeIn?: number; fadeOut?: number; loop?: boolean; bed?: boolean; quiet?: boolean }> = ({
  src, at, until, vol = 1, fadeIn = 0, fadeOut = 0, loop, bed, quiet,
}) => {
  const { fps } = useVideoConfig();
  const dur = until !== undefined ? Math.max(1, Math.round((until - at) * fps)) : undefined;
  const volume = (f: number) => {
    const local = f / fps, tAbs = at + local;
    let v = vol;
    if (bed) v *= duck(tAbs);
    if (quiet) v *= hush(tAbs);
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
// Her payal with every step round the peepal.
const STEPS = Array.from({ length: 12 }).map((_, i) => K.cross + 0.2 + i * 0.55).filter((a) => a < K.stop - 0.1);

const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {tl.segments.map((g) => (
        // The pandit's mantras stop dead when Guddi stops walking.
        <Sequence key={g.id} from={Math.round(g.start * fps)} durationInFrames={g.id === 'u5-mantra' ? Math.round((K.turn + 0.3 - g.start) * fps) : Math.ceil(g.fileDuration * fps) + 3} layout="none" name={g.id}>
          <Html5Audio src={staticFile(g.file)} />
        </Sequence>
      ))}
      {/* Recap: the alta; her laugh; the smile. */}
      <Cue bed src="sound/drones/low-drone-loop.wav" at={0} until={K.grin} vol={0.22} loop fadeIn={0.4} fadeOut={0.1} />
      <Cue src={`${F}alta-brush.wav`} at={0.2} vol={0.4} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.grin} until={K.grin + 1} vol={0.9} fadeOut={0.5} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.grin} vol={0.8} />
      <Cue src="soundeffect/glitch/short-impact-static.mp3" at={K.grinEnd} vol={0.5} />
      {/* Hook: the wedding, far off. */}
      <Cue bed src={`${F}shehnai-wedding.wav`} at={K.hook} until={K.title} vol={0.14} fadeIn={0.6} fadeOut={0.3} />
      <Cue bed src={`${F}dhuni-fire.wav`} at={K.hook} until={K.title} vol={0.2} loop fadeIn={0.4} fadeOut={0.3} />
      {/* Title. */}
      <Cue src="soundeffect/risers/reverse-riser.wav" at={K.title - 1.1} vol={0.35} />
      <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={K.title} vol={0.55} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.title} vol={0.5} />
      <Cue src={`${F}temple-bell.wav`} at={K.title + 0.2} until={K.temple} vol={0.3} fadeOut={0.6} />
      {/* The Ojha at dusk: his dhuni, crickets, his bell; the rule, whole at last. */}
      <Cue bed src={`${F}dhuni-fire.wav`} at={K.temple} until={K.mandap} vol={0.35} loop fadeIn={0.6} fadeOut={0.5} />
      <Cue bed src="sound/ambience/night-crickets-loop.mp3" at={K.temple} until={K.mandap} vol={0.16} fadeIn={0.6} fadeOut={0.5} />
      <Cue src={`${F}temple-bell.wav`} at={K.temple + 0.4} until={K.temple + 3} vol={0.25} fadeOut={1} />
      <Cue bed src="sound/drones/suspense-mystery-bass.mp3" at={K.ojha} until={K.mandap} vol={0.2} fadeIn={1} fadeOut={0.5} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={w('u5-haath', 'बुआ के')} vol={0.45} />
      {/* The mandap: shehnai, the havan, the guests — and her humming at his ear. */}
      <Cue bed src={`${F}shehnai-wedding.wav`} at={K.mandap} until={K.turn + 0.15} vol={0.3} loop fadeIn={0.6} fadeOut={0.2} />
      <Cue bed quiet src={`${F}dhuni-fire.wav`} at={K.mandap} until={K.vidaai} vol={0.28} loop fadeIn={0.5} fadeOut={0.5} />
      <Cue bed src="sound/ambience/bazaar-crowd.mp3" at={K.mandap} until={K.turn + 0.2} vol={0.12} fadeIn={0.6} fadeOut={0.2} />
      <Cue bed quiet src="sound/drones/low-drone-loop.wav" at={K.feet} until={K.phera7} vol={0.22} loop fadeIn={1} fadeOut={0.8} />
      <Cue quiet src="soundeffect/human/fast-heartbeat.mp3" at={K.pull} until={K.place + 0.3} vol={0.3} fadeIn={0.5} fadeOut={0.3} />
      <Cue src={`${F}thread-pull.wav`} at={K.corner + 0.3} vol={0.6} />
      <Cue src={`${F}thread-pull.wav`} at={K.pull + 0.1} vol={0.55} />
      <Cue src={`${F}soil-shift.wav`} at={K.drag + 0.1} until={K.khamba + 0.4} vol={0.5} fadeOut={0.3} />
      <Cue src={`${F}nail-scratch.wav`} at={K.slip - 0.1} vol={0.45} />
      {/* She stops; the shehnai and the mantras cut off; she runs. */}
      <Cue src="soundeffect/human/tinnitus-ring.wav" at={K.turn + 0.2} until={K.tug} vol={0.05} fadeIn={0.3} fadeOut={0.2} />
      {[0, 0.28, 0.56, 0.84].map((d) => <Cue key={d} src={`${F}payal.wav`} at={K.run + d} until={K.run + d + 0.4} vol={0.4} fadeOut={0.15} />)}
      <Cue src="soundeffect/impacts/cinematic-whoosh-deep-impact.mp3" at={K.tug} vol={0.5} />
      {/* The tug of war; Bua backing away; her bangles. */}
      <Cue src={`${F}thread-pull.wav`} at={K.tug + 0.9} vol={0.55} />
      <Cue src={`${F}thread-pull.wav`} at={K.tug + 2.6} vol={0.5} />
      <Cue src={`${F}choodi.wav`} at={K.bua + 0.3} vol={0.3} />
      <Cue src={`${F}choodi.wav`} at={K.bua + 1.8} vol={0.3} />
      {/* Her fingers, one at a time; the doll turns its face to her. */}
      {FINGERS.map((a, i) => <Cue key={`f${i}`} src={`${F}choodi.wav`} at={a} until={a + 0.5} vol={0.35} fadeOut={0.2} />)}
      <Cue src={`${F}neck-creak.wav`} at={K.dollTurn + 0.2} vol={0.35} />
      {/* The doll in her hands: three seconds of nothing. Then it smiles. */}
      <Cue src="soundeffect/human/single-heartbeat.mp3" at={K.place + 0.6} vol={0.5} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={K.place + 1.4} vol={0.45} />
      {/* The chunri moves to Bua. */}
      <Cue src={`${F}thread-pull.wav`} at={K.unwind} vol={0.6} />
      <Cue src="soundeffect/risers/suspense-swell.mp3" at={K.swap} until={K.phera7} vol={0.3} fadeOut={0.3} />
      {/* The seventh phera — only hers; the shehnai again, softly. */}
      <Cue bed src={`${F}shehnai-wedding.wav`} at={K.phera7} until={K.vidaai + 0.6} vol={0.2} loop fadeIn={1} fadeOut={0.8} />
      <Cue src={`${F}temple-bell.wav`} at={s('u5-pandit').start - 0.2} until={s('u5-pandit').start + 2.5} vol={0.25} fadeOut={1} />
      {/* Dawn: the vidaai. */}
      <Cue src={`${F}crow-caw.mp3`} at={K.vidaai + 0.3} vol={0.22} />
      <Cue bed src="sound/music/best1.mp3" at={K.vidaai} until={K.cross} vol={0.15} fadeIn={1.2} fadeOut={1.5} />
      <Cue bed src="sound/ambience/bazaar-crowd.mp3" at={K.vidaai} until={K.ankitDawn + 1} vol={0.08} fadeIn={0.8} fadeOut={0.8} />
      <Cue bed src="sound/ambience/soft-wind-interior.mp3" at={K.empty} until={K.cross} vol={0.2} fadeIn={0.5} fadeOut={0.5} />
      {/* The crossroads: wind; the bell that rings with no wind; her payal with every step. */}
      <Cue bed src="sound/ambience/scary-wind.mp3" at={K.cross} until={K.jump} vol={0.3} fadeIn={0.4} fadeOut={0.2} />
      <Cue src={`${F}temple-bell.wav`} at={K.cross + 0.3} until={K.cross + 3.8} vol={0.45} fadeOut={1.2} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.cross} until={K.jump} vol={0.25} loop fadeIn={1} fadeOut={0.1} />
      {STEPS.map((a, i) => <Cue key={`s${i}`} src={`${F}payal.wav`} at={a} until={a + 0.45} vol={0.22} fadeOut={0.15} />)}
      <Cue src="soundeffect/human/single-heartbeat.mp3" at={K.count} vol={0.5} />
      <Cue src="soundeffect/human/tinnitus-ring.wav" at={K.stop} until={K.jump} vol={0.05} fadeIn={0.5} fadeOut={0.1} />
      {/* ⚡ The same face, twice. */}
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.jump} until={K.jump + 1} vol={0.95} fadeOut={0.5} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.jump} vol={0.9} />
      <Cue src={`${F}payal.wav`} at={K.jump} vol={0.6} />
      <Cue src="soundeffect/glitch/short-impact-static.mp3" at={K.jumpEnd} vol={0.5} />
      {/* The new utaara: its diya; crickets far off; the bell, once more. */}
      <Cue src={`${F}diya-ignite.wav`} at={K.utaara} vol={0.4} />
      <Cue bed src={`${F}diya-flame-flutter.wav`} at={K.utaara} until={END} vol={0.25} fadeIn={0.3} fadeOut={1} />
      <Cue bed src="sound/ambience/night-crickets-loop.mp3" at={K.utaara} until={END} vol={0.12} fadeIn={1} fadeOut={1.2} />
      <Cue bed src="sound/music/best2.mp3" at={K.utaara + 1} until={END} vol={0.18} fadeIn={2} fadeOut={1.5} />
      <Cue src={`${F}temple-bell.wav`} at={END - 1.6} until={END} vol={0.3} />
      {/* Loop seam: frame 0's bed comes back under the last beat. */}
      <Cue src="sound/drones/low-drone-loop.wav" at={END - LOOP - 0.3} until={END} vol={0.22} loop fadeIn={0.4} />
    </>
  );
};

// ---------- Text ----------

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';
const redGlow = `0 0 24px rgba(255,40,40,0.6), ${OUTLINE}`;
const text = (size: number, color = '#f4f4f4', font = FONT.caption): React.CSSProperties => ({
  position: 'absolute', left: 60, width: 960, textAlign: 'center', fontFamily: font, fontWeight: font === FONT.caption ? 800 : 400,
  fontSize: size, lineHeight: 1.25, color, textShadow: OUTLINE,
});
const fade = (t: number, a: number, b: number, f = 0.25) => interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);

// HauntedToons watermark: only the handle, small and faint (AGENTS.md retention rules: no promo look).
const Brand: React.FC = () => (
  <div style={{ position: 'absolute', top: 140, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 26, color: '#ffffff', opacity: 0.3, textShadow: OUTLINE, letterSpacing: 1 }}>
    @hauntedtoons.horror
  </div>
);

const Phere: React.FC<{ top: number; opacity: number; size?: number; n: string }> = ({ top, opacity, size = 64, n }) => (
  <div style={{ position: 'absolute', top, width: 1080, display: 'flex', justifyContent: 'center', opacity }}>
    <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: size, color: '#fff', padding: '8px 40px', borderRadius: 18, border: `4px solid ${RED}`, background: 'rgba(120,10,16,0.55)', textShadow: OUTLINE }}>
      🔴 {n}
    </div>
  </div>
);

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  // Frame 0 (and the loop seam, red line not yet in, so the seam matches frame 0): this part's hook, big.
  {
    const hkEnd = s('u5-hook').end;
    const hk = t < K.end ? interpolate(t, [hkEnd + 0.2, hkEnd + 0.5], [1, 0], clamp) : prog(t, END - LOOP, END - 0.2);
    if (hk > 0) {
      const pop = w('u5-hook', 'गुड्डी');
      const red = t < K.end ? interpolate(t, [pop - 0.05, pop + 0.12], [0, 1], clamp) : 0;
      els.push(
        <div key="hk" style={{ position: 'absolute', top: 400, left: 60, width: 960, opacity: hk }}>
          <div style={{ ...text(84, '#f4f4f4', FONT.title), position: 'relative', left: 0 }}>आज सातवाँ फेरा है।</div>
          <div style={{ ...text(100, RED, FONT.title), position: 'relative', left: 0, marginTop: 14, opacity: red, textShadow: redGlow, transform: `scale(${1.2 - 0.2 * red})` }}>गुड्डी का भी… और मेरा भी।</div>
        </div>,
      );
    }
  }
  const recap = fade(t, 0.05, K.hook, 0.3);
  if (recap > 0) els.push(<div key="rc" style={{ ...text(40, '#cfd8e6'), top: 230, opacity: recap }}>पिछले भाग में…</div>);
  if (t >= K.title && t < K.temple) {
    const a = (d: number) => interpolate(t, [K.title + d, K.title + d + 0.35], [0, 1], clamp) * interpolate(t, [K.temple - 0.3, K.temple], [1, 0], clamp);
    els.push(
      <div key="t2" style={{ ...text(230, '#f4f4f4', FONT.title), top: 400, opacity: a(0), transform: `scale(${1 + (1 - a(0)) * 0.15})` }}>उतारा</div>,
      <div key="t3" style={{ ...text(64, '#ff3b3b'), top: 720, opacity: a(0.3), textShadow: redGlow }}>PART 5</div>,
      <Phere key="t4" top={830} opacity={a(0.55)} size={56} n="फेरे 6/7" />,
    );
  }
  const ph = fade(t, K.count, K.jump, 0.2);
  if (ph > 0) els.push(<Phere key="ph" top={300} opacity={ph} size={76 + (1 - prog(t, K.count, K.count + 0.3)) * 24} n="फेरे 7/7" />);
  if (t >= K.end) {
    const out = 1 - prog(t, END - LOOP - 0.4, END - LOOP);
    const a = (d: number, len = 0.4) => interpolate(t, [K.end + d, K.end + d + len], [0, 1], clamp) * out;
    els.push(
      <div key="e1" style={{ ...text(150, '#f4f4f4', FONT.title), top: 300, opacity: a(0.1) }}>उतारा</div>,
      <div key="e2" style={{ ...text(56, '#ff3b3b'), top: 530, opacity: a(0.4), textShadow: redGlow, letterSpacing: 4 }}>— समाप्त —</div>,
      <div key="e3" style={{ ...text(60, '#f4f4f4', FONT.title), top: 700, opacity: a(0.9) }}>आपने कभी उतारा देखा है?</div>,
      <div key="e4" style={{ ...text(52), top: 820, opacity: a(1.2) }}>कमेंट करो 👇</div>,
      <div key="nx" style={{ position: 'absolute', top: 930, left: 60, width: 960, opacity: a(1.4) }}>
        <div style={{ ...text(52, RED, FONT.title), position: 'relative', left: 0, textShadow: redGlow }}>अगली कहानी…</div>
        <div style={{ ...text(84, '#f4f4f4', FONT.title), position: 'relative', left: 0, marginTop: 4 }}>चौथा कंधा</div>
      </div>,
      <div key="e5" style={{ ...text(78), top: 1170, opacity: a(1.6) }}>@hauntedtoons.horror</div>,
      <div key="e5b" style={{ ...text(42, '#cfd8e6'), top: 1262, opacity: a(1.6) }}><span style={{ color: '#ff4a4a' }}>▶</span> YouTube · Instagram</div>,
      <div key="e6" style={{ position: 'absolute', top: 1350, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(2.0) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 50, color: '#fff', padding: '12px 40px', border: `4px solid ${RED}`, background: 'rgba(208,32,42,0.25)', transform: `scale(${1 + Math.sin(t * 5) * 0.03})`, textShadow: OUTLINE }}>
          FOLLOW करो · अगली कहानी मिस न हो
        </div>
      </div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<Brand /></AbsoluteFill>;
};

// The clean wrist and the empty mandap at dawn were bright (luma ~115 in the first cut): graded down (AGENTS.md rule 12).
const grade = (t: number) => (t >= K.wristClean && t < K.cross ? 'brightness(0.45) saturate(0.65)' : 'none');

// ---------- Composition ----------

export const S5Part5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const jolt = (t >= K.grin && t < K.grin + 0.4) || (t >= K.jump && t < K.jump + 0.5);
  const shake = jolt ? 28 : t >= K.tug && t < K.guddi2 ? 6 : t >= K.feet && t < K.place ? 3.5 : t >= K.cross && t < K.jump ? 3 : 2.5;
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <Flicker amount={0.04}>
        <Camera progress={0} zoom={[1.03, 1.03]} shake={shake}>
          <AbsoluteFill style={{ filter: grade(t) }}>
            <svg width={1080} height={1920} viewBox="0 0 1080 1920"><Shot t={t} /></svg>
          </AbsoluteFill>
        </Camera>
      </Flicker>
      <ColorFlash t={t} at={K.grin} color={RED} peak={0.55} dur={0.4} />
      <ColorFlash t={t} at={K.title} color={RED} peak={0.4} dur={0.35} />
      <ColorFlash t={t} at={K.tug} color="#ffffff" peak={0.15} dur={0.2} />
      <ColorFlash t={t} at={K.place + 1.4} color="#ffffff" peak={0.18} dur={0.2} />
      <ColorFlash t={t} at={K.jump} color={RED} peak={0.6} dur={0.45} />
      <Vignette strength={0.85} />
      <Grain opacity={0.08} />
      <Overlays t={t} />
      {!(t >= K.title && t < K.temple) && t < K.end ? <Captions t={t} tl={tl} hidden={['u5-hook']} top={1250} /> : null}
      <SoundDesign />
    </AbsoluteFill>
  );
};
