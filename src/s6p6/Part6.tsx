// चौथा कंधा — PART 6 "चौथा कंधा" (finale, HauntedToons; script: story6/scriptStory/part06-script.md).
// One twist, said and written: Papa wanted to leave, and the one who turned his feet every night was Manu.
// Recap is Part 5's "मरे हुए जवाब नहीं देते" over the kalash. Then the stake, the memory, the breath,
// the replay, the twist, four different scares, the fourth shoulder, Amma's count to four, the bend he
// does not run from, the ghat at dawn, and the last order. End card names the next story. Loop returns
// to frame 0 without the red line. Built the way Part 5 is built, under AGENTS.md retention rules.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S6P6.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { Score } from '../lib/score';
import { Black } from '../lib/ut-p1';
import { TitleBg } from '../lib/ck-t';
import { AmmaNight } from '../lib/ck-p1v2';
import { GhatNight, MandirMod } from '../lib/ck-p3';
import { AmmaShutters, ArthiRoom, BurntFaces, FeetStay, GangaDawn, LucknowMorning, MaaFeel, ManuBetween, Mundan, PapaLies, PapaSoft, PapaTurns, SirhaanePapa } from '../lib/ck-p5';
import { BreathCorridor, TurnFeet } from '../lib/ck-p5v2';
import {
  AshLunge, ChutkiUndo, CotSpin, DehleezThread, DoorPairs, Frame0, LaneFamily, ModCatch, PhoneRoom, RegisterKandha, ShoulderUp, StakeRoom,
} from '../lib/ck-p6';

export const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg, w = tl.word;
const END = tl.duration;
const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / Math.max(0.05, b - a)));
const LOOP = 0.6;
const ease = (p: number) => p * p * (3 - 2 * p);
const talkOf = (t: number, ...ids: string[]) => (ids.some((id) => t >= s(id).start && t < s(id).end) ? 1 : 0);

const replay0 = s('s6p6-chutki').end + 0.12;
const quiet = s('s6p6-twist').start - 1.5;

export const K = {
  title: s('s6p6-hook').end + 0.12,
  daav: s('s6p6-daav').start - 0.08,
  yaad: s('s6p6-paanch').start - 0.12,
  mera: s('s6p6-mera').start,
  hosh: s('s6p6-hosh').start - 0.08,
  bhaap: s('s6p6-bhaap').start - 0.12,
  chutki: s('s6p6-chutki').start - 0.1,
  replay: replay0,
  quiet,
  twist: s('s6p6-twist').start,
  twistOff: s('s6p6-twist').end + 0.05,
  zinda: s('s6p6-zinda').start,
  prep1: s('s6p6-pret').start - 1.05,
  js1: s('s6p6-pret').start - 0.12,
  nahi: s('s6p6-nahi').start - 0.08,
  haath: s('s6p6-haath').start - 0.12,
  lies: s('s6p6-haath').end + 0.12,
  feet: s('s6p6-ruke').start - 1.05,
  ruke: s('s6p6-ruke').start,
  pair: s('s6p6-pair').start - 0.08,
  sama: s('s6p6-meramanu').end + 0.05,
  prep2: s('s6p6-purkhe').start - 1.05,
  js2: s('s6p6-purkhe').start - 0.08,
  kyun: s('s6p6-kyun').start - 0.08,
  lift: s('s6p6-ramnaam').start - 0.4,
  behind: s('s6p6-ginti').start - 1.05,
  ginti: s('s6p6-ginti').start - 0.08,
  char: s('s6p6-char').start,
  shut: s('s6p6-char').end - 0.15,
  bas: s('s6p6-bas').start - 0.08,
  bhaari: s('s6p6-bhaari').start,
  knee: s('s6p6-bhaari').end - 0.15,
  js3: s('s6p6-nahibhaaga').start - 1.35,
  hold: s('s6p6-nahibhaaga').start - 0.1,
  reg: s('s6p6-lakeer').start - 0.15,
  pour: s('s6p6-muskaan').start - 1.35,
  turn: s('s6p6-muskaan').start - 0.1,
  subah: s('s6p6-subah').start - 0.1,
  hukum: s('s6p6-hukum').start - 0.12,
  js4: s('s6p6-hukum').end - 0.08,
  end: s('s6p6-hukum').end + 1.15,
};

export const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t >= END - LOOP) return <Frame0 t={t} />;
  // Recap on the kalash (frame 0); under the hook, cut to his feet on the bier pointing at the door, so the
  // opening isn't one held shot for 11s.
  if (t < s('s6p6-hook').start - 0.1) return <Frame0 t={t} p={prog(t, 0, K.title) * 0.25} />;
  if (t < K.title) return <g><FeetStay t={t} reach={0} stop={0} /><rect y={1560} width={1080} height={360} fill="#0b0d12" /></g>;
  if (t < K.daav) return <TitleBg t={t} />;
  if (t < K.yaad) return <StakeRoom t={t} ash={0.25 + prog(t, K.daav, K.yaad) * 0.35} />;
  if (t < K.mera) return <LucknowMorning t={t} shake={0.35} />;
  if (t < K.mera + (s('s6p6-mera').end - K.mera) * 0.42) return <Mundan t={t} p={prog(t, K.mera, K.mera + 1.2)} />;
  if (t < K.hosh) return <MandirMod t={t} tremble={prog(t, K.mera, K.hosh)} run={prog(t, K.mera + 1.6, K.hosh)} />;
  if (t < K.bhaap) return <SirhaanePapa t={t} p={prog(t, K.hosh, K.bhaap)} />;
  if (t < K.chutki) return <BreathCorridor t={t} push={prog(t, K.bhaap, K.chutki)} papa={0.85} />;
  if (t < K.replay) return <ChutkiUndo t={t} back={0} />;
  if (t < K.quiet) {
    const slot = Math.max(0.2, (K.quiet - K.replay) / 3);
    const i = Math.min(2, Math.floor((t - K.replay) / slot));
    const u = prog(t, K.replay + i * slot, K.replay + (i + 1) * slot);
    if (i === 0) return <CotSpin t={t} spin={u} />;
    if (i === 1) return <TurnFeet t={t} turn={u} />;
    return <ChutkiUndo t={t} back={u} />;
  }
  if (t < K.twistOff) return <Black />;
  if (t < K.prep1) return <TurnFeet t={t} turn={1} />;
  if (t < K.nahi) return <AshLunge t={t} lunge={t < K.js1 ? prog(t, K.prep1, K.js1) * 0.15 : ease(prog(t, K.js1, K.js1 + 0.45))} />;
  if (t < K.haath) {
    const u = prog(t, K.nahi, K.haath);
    if (u < 0.5) return <ManuBetween t={t} step={ease(u * 2)} calm={0.15} />;
    return <PapaSoft t={t} talk={talkOf(t, 's6p6-nahi')} />;
  }
  if (t < K.lies) return <MaaFeel t={t} touch={prog(t, K.haath, K.haath + 1.4)} startle={prog(t, K.haath + 0.2, K.haath + 1.1)} />;
  if (t < K.feet) return <PapaLies t={t} sink={prog(t, K.lies, K.feet) * 0.45} />;
  if (t < K.pair) return <FeetStay t={t} reach={prog(t, K.feet, K.feet + 0.7)} stop={prog(t, K.ruke, K.ruke + 0.8)} />;
  if (t < K.sama) return <PapaLies t={t} sink={0.35} />;
  if (t < K.prep2) return <PapaLies t={t} sink={prog(t, K.sama, K.prep2)} />;
  if (t < K.kyun) return <BurntFaces t={t} lift={t < K.js2 ? prog(t, K.prep2, K.js2) : 1} calm={prog(t, K.js2 + 0.6, K.kyun)} />;
  if (t < K.lift) {
    const a = s('s6p6-kyun').start, b = s('s6p6-kyun').end, u = prog(t, a, b);
    if (u < 0.34) return <GhatNight t={t} p={prog(t, a, a + (b - a) * 0.34)} />;
    if (u < 0.67) return <ArthiRoom t={t} gust={0} />;
    return <MandirMod t={t} tremble={0.4} run={prog(t, a + (b - a) * 0.67, b)} />;
  }
  if (t < K.behind) return <ShoulderUp t={t} up={prog(t, K.lift, K.lift + 1.1)} />;
  if (t < K.ginti) return <LaneFamily t={t} p={prog(t, K.behind, K.ginti)} />;
  if (t < K.char) return <AmmaNight t={t} p={0.35} talk={talkOf(t, 's6p6-ginti')} />;
  if (t < K.shut) return <AmmaNight t={t} p={0.35} talk={0} />;
  if (t < K.bas) return <AmmaShutters t={t} talk={talkOf(t, 's6p6-char')} close={prog(t, K.shut, K.bas)} />;
  if (t < K.bhaari) return <LaneFamily t={t} p={0.35 + prog(t, K.bas, K.bhaari) * 0.3} />;
  if (t < K.reg) {
    return (
      <ModCatch
        t={t}
        knee={prog(t, K.knee, K.knee + 0.45)}
        pass={prog(t, K.js3, K.js3 + 0.7)}
        dip={prog(t, K.js3 + 0.15, K.hold)}
        hold={prog(t, K.hold, K.hold + 0.8)}
      />
    );
  }
  if (t < K.pour) return <RegisterKandha t={t} clear={prog(t, s('s6p6-lakeer').start + 0.4, s('s6p6-lakeer').end)} />;
  if (t < K.turn) return <GangaDawn t={t} walk={prog(t, K.pour, K.turn)} pour={prog(t, K.pour + 0.3, K.turn)} />;
  if (t < K.subah) return <PapaTurns t={t} turn={prog(t, K.turn, K.turn + 1.2)} gone={prog(t, s('s6p6-muskaan').end - 0.8, K.subah)} />;
  if (t < K.hukum) return <DehleezThread t={t} down={prog(t, K.subah, K.subah + 1.6)} />;
  if (t < K.js4) return <PhoneRoom t={t} reach={prog(t, K.hukum, K.hukum + 1.3)} stop={prog(t, K.js4 - 1.05, K.js4 - 0.2)} />;
  if (t < K.end) return <DoorPairs t={t} />;
  return <TitleBg t={t} />;
};

export const grade = (t: number) => {
  if (t >= K.yaad && t < K.bhaap) return 'sepia(0.82) brightness(0.46) saturate(0.68) contrast(1.05)';
  if (t >= K.behind && t < K.bas) return 'brightness(0.74) saturate(0.78)';
  if (t >= K.reg && t < K.hukum) return 'brightness(0.68) saturate(0.72)';
  if (t >= K.hukum && t < K.end) return 'brightness(0.66) saturate(0.7)';
  if (t >= K.prep2 && t < K.kyun) return 'brightness(0.7)';
  if (t < 30) return 'brightness(0.8)';
  return 'brightness(0.86)';
};

const duck = (t: number) => {
  let d = 1;
  for (const g of tl.segments) if (!g.overlay) d = Math.min(d, interpolate(t, [g.start - 0.15, g.start, g.end, g.end + 0.3], [1, 0.55, 0.55, 1], clamp));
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

const SegAudio: React.FC<{ id: string; file: string; start: number; fileDuration: number }> = ({ id, file, start, fileDuration }) => {
  const { fps } = useVideoConfig();
  const chant = id.startsWith('s6p6-chant');
  const volume = (f: number) => {
    const local = f / fps;
    if (id === 's6p6-cheekh') return 0.12;
    if (!chant) return 1;
    const tAbs = start + local;
    let v = id === 's6p6-chant-far' ? 0.7 : 0.62;
    v *= Math.min(1, local / 0.55) * Math.min(1, Math.max(0, (fileDuration - local) / 0.8));
    if (id !== 's6p6-chant-far' && tAbs >= K.js3 - 0.3 && tAbs < K.hold + 0.7) v *= 0.32 + 0.2 * Math.sin(tAbs * 13);
    return Math.max(0, Math.min(1, v));
  };
  return (
    <Sequence from={Math.round(start * fps)} durationInFrames={Math.ceil(fileDuration * fps) + 3} layout="none" name={id}>
      <Html5Audio src={staticFile(file)} volume={volume} />
    </Sequence>
  );
};

const F = 'soundeffect/foley/', I = 'soundeffect/impacts/', H = 'soundeffect/human/';
export const SoundDesign: React.FC = () => (
  <>
    {tl.segments.map((g) => <SegAudio key={g.id} id={g.id} file={g.file} start={g.start} fileDuration={g.fileDuration} />)}
    <Score duck={duck} drone={[[K.daav, K.yaad, 0.1, 0.16], [K.subah, K.hukum, 0.1, 0.16]]} organ={[[K.hold, K.reg, 0.1, 0.1]]} />
    <Cue src={`${F}temple-bell.wav`} at={0} until={2.4} vol={0.22} fadeOut={1.2} />
    <Cue bed src={`${F}diya-flame-flutter.wav`} at={0} until={K.title} vol={0.2} fadeOut={0.3} />
    <Cue bed src="sound/drones/low-drone-loop.wav" at={0} until={K.title} vol={0.18} loop fadeOut={0.3} />
    <Cue src={`${I}glass-hit-suspense.mp3`} at={w('s6p6-hook', 'दोगे')} vol={0.28} />
    <Cue src={`${I}cinematic-whoosh-deep-impact.mp3`} at={K.title} vol={0.42} />
    <Cue src={`${I}sub-boom.wav`} at={K.title + 0.05} vol={0.45} />
    <Cue src={`${F}creaky-wood.mp3`} at={K.title + 0.1} until={K.title + 1.3} vol={0.2} fadeOut={0.3} />
    <Cue bed src="sound/ambience/dark-room-tone.mp3" at={K.daav} until={K.yaad} vol={0.22} fadeIn={0.3} fadeOut={0.3} />
    <Cue bed src={`${F}diya-flame-flutter.wav`} at={K.daav} until={K.yaad} vol={0.14} fadeOut={0.3} />
    <Cue src="story6/voiceover/part3/fx/tanpura-yaad.wav" at={K.yaad} until={s('s6p6-hosh').end} vol={0.28} fadeIn={0.4} />
    <Cue src="soundeffect/glitch/static-whoosh.mp3" at={K.mera - 0.04} vol={0.16} />
    <Cue src="soundeffect/glitch/static-whoosh.mp3" at={K.hosh - 0.04} vol={0.16} />
    <Cue bed src="sound/ambience/scary-wind.mp3" at={K.bhaap} until={K.chutki} vol={0.1} fadeIn={0.3} fadeOut={0.3} />
    <Cue src={`${H}slow-heartbeat.mp3`} at={K.replay} until={K.twist} vol={0.22} fadeIn={0.2} fadeOut={0.3} />
    <Cue bed src={`${F}diya-flame-flutter.wav`} at={K.quiet} until={K.zinda} vol={0.16} fadeIn={0.2} fadeOut={0.3} />
    <Cue src={`${I}hard-horror-hit.mp3`} at={K.js1} until={K.js1 + 0.9} vol={0.9} fadeOut={0.45} />
    <Cue src={`${I}sub-boom.wav`} at={K.js1} vol={0.7} />
    <Cue src={`${H}tinnitus-ring.wav`} at={K.js1 + 0.15} until={K.js1 + 1.1} vol={0.1} fadeOut={0.4} />
    <Cue src={`${F}creaky-wood.mp3`} at={K.ruke} until={K.ruke + 0.8} vol={0.16} fadeOut={0.3} />
    <Cue src={`${I}hard-horror-hit.mp3`} at={K.js2} until={K.js2 + 0.9} vol={0.9} fadeOut={0.4} />
    <Cue src={`${I}sub-boom.wav`} at={K.js2} vol={0.72} />
    <Cue src={`${H}tinnitus-ring.wav`} at={K.js2 + 0.12} until={K.js2 + 0.9} vol={0.1} fadeOut={0.35} />
    <Cue src={`${F}creaky-wood.mp3`} at={K.lift} until={K.lift + 1.2} vol={0.22} fadeOut={0.3} />
    <Cue src={`${F}barefoot-steps.wav`} at={K.behind} until={K.ginti} vol={0.16} fadeIn={0.2} fadeOut={0.3} />
    <Cue src={`${F}barefoot-steps.wav`} at={K.hold + 0.8} until={K.reg} vol={0.14} fadeIn={0.2} fadeOut={0.3} />
    <Cue src={`${I}sub-boom.wav`} at={K.knee} vol={0.55} />
    <Cue src={`${H}slow-heartbeat.mp3`} at={K.knee} until={K.js3} vol={0.24} fadeOut={0.2} />
    <Cue src={`${F}creaky-wood.mp3`} at={K.bhaari} until={K.knee + 0.4} vol={0.18} fadeOut={0.2} />
    <Cue src={`${I}hard-horror-hit.mp3`} at={K.js3} until={K.js3 + 0.85} vol={0.88} fadeOut={0.4} />
    <Cue src={`${I}sub-boom.wav`} at={K.js3} vol={0.6} />
    <Cue src={`${H}tinnitus-ring.wav`} at={K.js3 + 0.12} until={K.js3 + 1.05} vol={0.1} fadeOut={0.4} />
    <Cue src={`${F}barefoot-steps.wav`} at={K.js3} until={K.js3 + 0.7} vol={0.28} fadeOut={0.2} />
    <Cue bed src="sound/ambience/scary-wind.mp3" at={K.pour} until={K.subah} vol={0.1} fadeIn={0.4} fadeOut={0.4} />
    <Cue src={`${I}hard-horror-hit-low.wav`} at={K.js4} until={K.js4 + 0.7} vol={0.7} fadeOut={0.35} />
    <Cue src={`${I}sub-boom.wav`} at={K.js4} vol={0.5} />
    <Cue bed src="sound/drones/low-drone-loop.wav" at={K.end} until={END - LOOP} vol={0.12} loop fadeIn={0.3} fadeOut={0.3} />
    <Cue src={`${F}temple-bell.wav`} at={END - LOOP - 0.3} until={END} vol={0.14} fadeIn={0.3} />
    <Cue src={`${F}diya-flame-flutter.wav`} at={END - LOOP - 0.2} until={END} vol={0.2} fadeIn={0.3} />
    <Cue src="sound/drones/low-drone-loop.wav" at={END - LOOP - 0.2} until={END} vol={0.16} loop fadeIn={0.3} />
  </>
);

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

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  {
    const hk = t < K.end ? interpolate(t, [K.title - 0.25, K.title], [1, 0], clamp) : prog(t, END - LOOP, END - 0.15);
    if (hk > 0.01) {
      const pop = w('s6p6-hook', 'दोगे');
      const red = t < K.end ? interpolate(t, [pop - 0.05, pop + 0.12], [0, 1], clamp) : 0;
      els.push(
        <div key="hk" style={{ position: 'absolute', top: 400, left: 60, width: 960, opacity: hk }}>
          <div style={{ ...text(86, '#f4f4f4', FONT.title), position: 'relative', left: 0 }}>आज रात… आपका कोई अपना<br />जाना चाहे…</div>
          <div style={{ ...text(96, RED, FONT.title), position: 'relative', left: 0, marginTop: 12, opacity: red, textShadow: redGlow, transform: `scale(${1.16 - 0.16 * red})` }}>तो आप जाने दोगे?</div>
        </div>,
      );
    }
  }
  const recap = fade(t, 0.05, s('s6p6-recap').end + 0.15, 0.25);
  if (recap > 0) els.push(<Pill key="rc" label="पिछले भाग में…" opacity={recap} top={250} size={40} />);
  if (t >= K.title && t < K.daav) {
    const a = (d: number) => interpolate(t, [K.title + d, K.title + d + 0.22], [0, 1], clamp) * interpolate(t, [K.daav - 0.18, K.daav], [1, 0], clamp);
    els.push(
      <div key="t1" style={{ ...text(168, '#f4f4f4', FONT.title), top: 420, opacity: a(0), textShadow: redGlow }}>चौथा कंधा</div>,
      <div key="t2" style={{ ...text(60, '#ff3b3b'), top: 680, opacity: a(0.12), textShadow: redGlow }}>PART 6</div>,
      <Pill key="t3" label="🔴 रात 5/5" opacity={a(0.22)} top={790} red size={48} />,
      <Pill key="t4" label="कंधे 3/4" opacity={a(0.32)} top={890} size={44} />,
      <Pill key="t5" label="भोर से पहले" opacity={a(0.4)} top={980} size={40} />,
    );
  }
  const stake = fade(t, K.daav + 0.2, K.yaad, 0.2);
  if (stake > 0) els.push(<Pill key="k34" label="कंधे 3/4" opacity={stake} top={280} />);
  if (t >= K.twist && t < K.twistOff) {
    const tw = fade(t, K.twist, K.twistOff, 0.2);
    els.push(
      <div key="tw" style={{ ...text(78, '#f4f4f4', FONT.title), top: 760, opacity: tw }}>पापा को जाने से<br />रोकने वाला</div>,
      <div key="tw2" style={{ ...text(92, RED, FONT.title), top: 1020, opacity: tw, textShadow: redGlow }}>मैं था।</div>,
    );
  }
  const up = fade(t, K.lift + 0.35, K.bas, 0.25);
  const dipped = t >= K.js3 + 0.15 && t < K.hold + 0.35;
  if (up > 0) els.push(<Pill key="k44" label={dipped ? 'कंधे 3/4' : 'कंधे 4/4'} opacity={up} top={280} red={!dipped} />);
  if (t >= K.ginti && t < K.bas) {
    const n = t < w('s6p6-ginti', 'दो') ? 'एक' : t < w('s6p6-ginti', 'तीन') ? 'दो' : t < K.char ? 'तीन' : 'चार';
    els.push(<Pill key="cnt" label={n} opacity={0.9} top={360} size={64} />);
  }
  if (t >= K.end && t < END - LOOP) {
    const out = 1 - prog(t, END - LOOP - 0.35, END - LOOP);
    const a = (d: number) => interpolate(t, [K.end + d, K.end + d + 0.28], [0, 1], clamp) * out;
    els.push(
      <div key="e1" style={{ ...text(64, '#f4f4f4', FONT.title), top: 420, opacity: a(0) }}>— समाप्त —</div>,
      <div key="e2" style={{ ...text(78, RED, FONT.title), top: 620, opacity: a(0.25), textShadow: redGlow }}>अगली कहानी… बरसी</div>,
      <div key="e3" style={{ ...text(40, '#f4f4f4'), top: 760, opacity: a(0.4) }}>जवाब मत देना · Chapter 2</div>,
      <div key="e4" style={{ position: 'absolute', top: 980, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(0.6) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 40, color: '#fff', padding: '12px 28px', border: `4px solid ${RED}`, background: 'rgba(208,32,42,0.25)', textShadow: OUTLINE }}>FOLLOW करो · ताकि अगली कहानी मिस न हो</div>
      </div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<Brand /></AbsoluteFill>;
};

// silent: picture only (the YouTube cut's blurred side fill draws a second, muted copy).
export const S6Part6: React.FC<{ silent?: boolean }> = ({ silent = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const jolt = (t >= K.js1 && t < K.js1 + 0.32) || (t >= K.js2 && t < K.js2 + 0.32) || (t >= K.js3 && t < K.js3 + 0.32) || (t >= K.js4 && t < K.js4 + 0.22);
  const shake = jolt ? (t >= K.js4 ? 10 : 22) : 2.2;
  const endCard = t >= K.end && t < END - LOOP;
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <Flicker amount={0.035}>
        <Camera progress={0} zoom={[1.03, 1.03]} shake={shake}>
          <AbsoluteFill style={{ filter: grade(t) }}>
            <svg width={1080} height={1920} viewBox="0 0 1080 1920"><Shot t={t} /></svg>
          </AbsoluteFill>
        </Camera>
      </Flicker>
      {endCard && <AbsoluteFill style={{ background: 'rgba(3,4,7,0.84)' }} />}
      <ColorFlash t={t} at={K.js1} color="#ff2a1a" peak={0.4} dur={0.2} />
      <ColorFlash t={t} at={K.js2} color="#ff4a18" peak={0.45} dur={0.25} />
      <ColorFlash t={t} at={K.js3} color="#f4f6ff" peak={0.4} dur={0.2} />
      <ColorFlash t={t} at={K.js4} color="#f4f6ff" peak={0.3} dur={0.12} />
      <ColorFlash t={t} at={K.mera} color="#f4efe6" peak={0.22} dur={0.1} />
      <ColorFlash t={t} at={K.mera + (s('s6p6-mera').end - K.mera) * 0.42} color="#f4efe6" peak={0.2} dur={0.1} />
      <ColorFlash t={t} at={K.hosh} color="#f4efe6" peak={0.2} dur={0.1} />
      <Vignette strength={0.86} />
      <Grain opacity={0.08} />
      <Overlays t={t} />
      {t < K.end && !(t >= K.title && t < K.daav) && !(t >= K.twist && t < K.twistOff) ? <Captions t={t} tl={tl} hidden={['s6p6-hook', 's6p6-twist']} top={1290} /> : null}
      {silent ? null : <SoundDesign />}
    </AbsoluteFill>
  );
};
