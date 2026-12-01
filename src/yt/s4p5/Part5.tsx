// YouTube (16:9) version of src/s4p5. Same timeline, shots and sound as the reel; only the framing (focusAt),
// on-screen text and end card are laid out for landscape.
// सुरंग 33 — भाग 5/5 "एक अंदर, एक बाहर" (FINALE, HauntedToons). Recap; 3:21, pitch dark, hands; two
// voices, both Dishu; he remembers the shadows — one flash at 1%: the left one has a shadow, the right one
// no face. Her hand is warm; "तू आ गया… पागल…". They run for the dawn; she goes out first; a cold hand on
// his ankle; "एक बाहर… तो एक अंदर"; he pushes her into the light. 3:33. She cries in the snow; footsteps;
// "Apvarg" walks out smiling, "चल… घर चलते हैं।" — their hug throws one shadow. On the train home, a
// tunnel: "तेरे हाथ इतने ठंडे क्यों हैं?" The light comes back: no shadow beside hers; he turns and smiles
// ⚡. The narrator was in the tunnel all along. "…हो सकता है वो मैं होऊँ।" ⚡ the faceless face. समाप्त.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../../generated/S4P5.json';
import p1Data from '../../generated/S4P1.json';
import { makeTimeline, type TimelineData } from '../../lib/timeline';
import { Camera, clamp, ColorFlash, Grain, Vignette } from '../../lib/effects';
import { FONT } from '../../lib/fonts';
import { END_COL, Landscape, OUTLINE, SubscribeButton, YtCaptions, ytText as text } from '../../lib/yt';
import { Black, EndBg, RED } from '../../lib/sr-p1';
import { MallRoad } from '../../lib/sr-p2';
import { OneOut, TitleMist, UncleClose } from '../../lib/sr-p3';
import { DemonFace, FarLight, HandsDark } from '../../lib/sr-p4';
import {
  AnkleGrab, ApvargInTunnel, ApvargOut, ClaspSwap, DishuConfused, DishuKneel, DishuScream, Faceless, FlashFreeze, HugShadows, MouthSteps, PhoneOnePercent,
  PushOut, RealDishu, RunToLight, TrainSeats, TrainShadows, TwoInDark, WarmHands,
} from '../../lib/sr-p5';

const tl = makeTimeline(tlData as TimelineData);
const p1 = makeTimeline(p1Data as TimelineData);
const s = tl.seg, w = tl.word;
const END = tl.duration;
const ease = (p: number) => p * p * (3 - 2 * p);
const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const talkOf = (t: number, id: string) => (t >= s(id).start && t < s(id).end ? 1 : 0);

const K = {
  recap2: s('s4p5-recap2').start - 0.4,
  hook: s('s4p5-hook').start - 0.6,
  title: s('s4p5-hook').end + 0.3,
  dark: s('s4p5-andhera').start - 0.15,
  two: s('s4p5-left').start - 0.3,
  memory: s('s4p5-yaad').start - 0.3,
  phone: s('s4p5-battery').start - 0.3,
  tap: w('s4p5-battery', 'एक फ़्लैश') + 0.6,
  flash: s('s4p5-baayin').start - 1.6,
  warm: w('s4p5-baayin', 'मैंने उसका') - 0.1,
  real: s('s4p5-pagal').start - 0.3,
  run: s('s4p5-bhaage').start - 0.3,
  out: s('s4p5-takhna').start - 0.2,
  ankle: w('s4p5-takhna', 'कि किसी') - 0.1,
  rule: s('s4p5-niyam').start - 0.3,
  push: s('s4p5-dhakel').start - 0.3,
  scream: s('s4p5-cheekh').start - 0.1,
  blackout: s('s4p5-cheekh').end + 0.4,
  morning: s('s4p5-roti').start - 0.8,
  steps: w('s4p5-roti', 'फिर सुरंग') - 0.1,
  walkout: s('s4p5-ghar').start - 1.2,
  hug: s('s4p5-lipat').start - 0.2,
  train: s('s4p5-train').start - 0.4,
  tdark: w('s4p5-train', 'अँधेरा हुआ'),
  clasp: w('s4p5-train', 'और दिशु ने') - 0.1,
  confused: s('s4p5-thande').start - 0.2,
  light: s('s4p5-thande').end + 0.4,
  turnEnd: s('s4p5-thande').end + 2.2,
  inTunnel: w('s4p5-sach', 'मैं आज भी') - 0.1,
  warn: s('s4p5-agar').start - 0.3,
  last: s('s4p5-main').start - 0.4,
  final: s('s4p5-main').end + 0.25,
  black: s('s4p5-main').end + 0.85,
  endText: s('s4p5-main').end + 1.25,
};
const memoryRanges = [[0, K.hook], [K.memory, K.phone], [K.rule, K.push]];
const isMemory = (t: number) => memoryRanges.some(([a, b]) => t >= a && t < b);

// ---------- Picture ----------

export const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t < K.recap2) return <FarLight t={t} />;
  if (t < K.hook) return <DemonFace t={t} p={prog(t, K.recap2, K.hook)} />;
  if (t < K.dark) return <TitleMist t={t} p={prog(t, K.hook, K.dark)} />;
  if (t < K.two) return <HandsDark t={t} p={prog(t, K.dark, K.two)} />;
  if (t < K.memory) return <TwoInDark t={t} left={talkOf(t, 's4p5-left')} right={talkOf(t, 's4p5-right')} />;
  if (t < K.phone) return <MallRoad t={t} t0={K.memory} feet={1} rec={false} />;
  if (t < K.flash) return <PhoneOnePercent t={t} tap={prog(t, K.tap, K.tap + 0.15)} />;
  if (t < K.warm) return <FlashFreeze t={t} p={prog(t, K.flash, K.warm)} />;
  if (t < K.real) return <WarmHands t={t} p={prog(t, K.warm, K.warm + 0.7)} />;
  if (t < K.run) return <RealDishu t={t} laugh={t > s('s4p5-pagal').start + 1.6 && t < s('s4p5-pagal').end + 0.2 ? 1 : 0} />;
  if (t < K.out) return <RunToLight t={t} p={prog(t, K.run, K.out)} />;
  if (t < K.ankle) return <OneOut t={t} p={prog(t, K.out, K.ankle)} />;
  if (t < K.rule) return <AnkleGrab t={t} p={prog(t, K.ankle, K.ankle + 0.5)} />;
  if (t < K.push) return <UncleClose t={t} talk={talkOf(t, 's4p5-niyam')} eyes="open" />;
  if (t < K.scream) return <PushOut t={t} p={prog(t, w('s4p5-dhakel', 'मैंने…'), s('s4p5-dhakel').end)} />;
  if (t < K.blackout) return <DishuScream t={t} />;
  if (t < K.morning) return <Black />;
  if (t < K.steps) return <DishuKneel t={t} p={prog(t, K.morning, K.steps)} />;
  if (t < K.walkout) return <MouthSteps t={t} p={prog(t, K.steps, K.walkout)} />;
  if (t < K.hug) return <ApvargOut t={t} talk={talkOf(t, 's4p5-ghar')} />;
  if (t < K.train) return <HugShadows t={t} />;
  if (t < K.clasp) return <TrainSeats t={t} dark={prog(t, K.tdark, K.tdark + 0.3)} />;
  if (t < K.confused) return <ClaspSwap t={t} p={prog(t, K.clasp, K.clasp + 0.7)} />;
  if (t < K.light) return <DishuConfused t={t} />;
  if (t < K.inTunnel) return <TrainShadows t={t} light={prog(t, K.light, K.light + 0.5)} turn={prog(t, K.light + 0.6, K.turnEnd)} />;
  if (t < K.warn) return <ApvargInTunnel t={t} p={prog(t, K.inTunnel, K.inTunnel + 2.5)} />;
  if (t < K.last) return <TitleMist t={t} p={prog(t, K.warn, K.last)} />;
  if (t < K.final) return <Black />;
  if (t < K.black) return <Faceless t={t} p={prog(t, K.final, K.black)} />;
  if (t < K.endText) return <Black />;
  return <EndBg t={t} />;
};

// Where the 16:9 frame centres on the 1080x1920 stage (stage-y), shot by shot: the same cascade as `Shot`.
// Landscape shows stage-y focus±540 (clamped to the stage, so 1380 = the bottom-most window). Subtitles cover
// roughly the bottom 145px, so faces and the thing each shot is about sit above that.
export const focusAt = (t: number): number => {
  if (t < K.recap2) return 860;   // FarLight: the far phone light (cy 860) dead centre.
  if (t < K.hook) return 960;     // DemonFace: the huge face (y ~470..1460), eyes to mouth.
  if (t < K.dark) return 1220;    // TitleMist: the tunnel mouth; the title sits over its black arch.
  if (t < K.two) return 1220;     // HandsDark: the field of hands (y ~690..1810), the lowest ones under the subtitles.
  if (t < K.memory) return 1120;  // TwoInDark: both of her, heads (y ~640) in frame; feet under the subtitles.
  if (t < K.phone) return 1380;   // MallRoad (pushed in on her feet): her feet with no shadow, and his long shadow.
  if (t < K.flash) return 1020;   // PhoneOnePercent: battery, 1%, torch button and FLASHLIGHT label.
  if (t < K.warm) return 980;     // FlashFreeze: both faces (y ~870..1180) and her shadow's head on the wall (from 587).
  if (t < K.real) return 1050;    // WarmHands: the two hands meeting at y ~1050.
  if (t < K.run) return 930;      // RealDishu: her face (y ~570..1170).
  if (t < K.out) return 1060 - 252 * ease(prog(t, K.run, K.out)); // RunToLight: follows the arch of light as it grows (its centre is 1028 - 252·k).
  if (t < K.ankle) return 1140;   // OneOut: the whole arch (from 600), she walks out into it (feet ~1500).
  if (t < K.rule) return 1180;    // AnkleGrab: ankle, shoe and the pale hand closing (y ~1150..1470).
  if (t < K.push) return 880;     // UncleClose: Dhaniram, cap to chin (y ~490..1145).
  if (t < K.scream) return 1100;  // PushOut: his head and arm, her figure in the mouth.
  if (t < K.blackout) return 880; // DishuScream: her face (y ~550..1115), room above her head for "3:33".
  if (t < K.morning) return 960;  // Black.
  if (t < K.steps) return 1200;   // DishuKneel: her face in front of the black arch.
  if (t < K.walkout) return 1300; // MouthSteps: the figure walking out of the arch (y ~940..1650).
  if (t < K.hug) return 940;      // ApvargOut: his face (y ~630..1130).
  if (t < K.train) return 1380;   // HugShadows: the two of them (from 868) and the one long shadow on the snow (to ~1860).
  if (t < K.clasp) return 880;    // TrainSeats: both faces (y ~700..1115), the window above.
  if (t < K.confused) return 1050; // ClaspSwap: the two hands at y ~1050.
  if (t < K.light) return 930;    // DishuConfused: her face (y ~590..1155).
  if (t < K.inTunnel) return 970; // TrainShadows: her shadow on the wall (from 568), the bare wall beside it, both faces.
  if (t < K.warn) return 1000;    // ApvargInTunnel: his pale face (y ~700..1180) among the figures.
  if (t < K.last) return 1220;    // TitleMist again: the tunnel mouth.
  if (t < K.final) return 960;    // Black.
  if (t < K.black) return 1000;   // Faceless: the blank face, filling the frame (y ~470..1550).
  if (t < K.endText) return 960;  // Black.
  return 900;                     // EndBg: the faint "33" (y ~400..500) and the arch.
};

// ---------- Sound ----------

const duck = (t: number) => {
  let d = 1;
  for (const g of tl.segments) if (!g.overlay) d = Math.min(d, interpolate(t, [g.start - 0.15, g.start, g.end, g.end + 0.3], [1, 0.5, 0.5, 1], clamp));
  return d;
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
      {/* Recap. */}
      <Cue src="soundeffect/glitch/static-whoosh.mp3" at={0} vol={0.35} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.recap2} until={K.hook} vol={0.7} fadeOut={0.3} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.recap2} vol={0.7} />
      {/* The last night. */}
      <Cue bed src="sound/ambience/scary-wind.mp3" at={K.hook} until={K.dark} vol={0.25} fadeIn={0.4} fadeOut={0.3} />
      <Cue src="soundeffect/risers/reverse-riser.wav" at={K.title - 1.1} vol={0.3} />
      <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={K.title} vol={0.55} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.title} vol={0.5} />
      <Cue bed src="sound/drones/deep-cinematic-wind-hum.mp3" at={K.dark} until={K.run} vol={0.25} fadeIn={0.6} fadeOut={0.3} />
      <Cue src="soundeffect/human/whispers.mp3" at={K.dark} until={K.two + 0.5} vol={0.25} fadeIn={0.3} fadeOut={0.4} />
      <Cue src="soundeffect/human/fast-heartbeat.mp3" at={K.dark} until={K.flash} vol={0.3} fadeIn={0.5} fadeOut={0.2} />
      <Cue src="soundeffect/human/tinnitus-ring.wav" at={K.two} until={K.memory} vol={0.08} fadeIn={1} fadeOut={0.3} />
      <Cue src="soundeffect/glitch/tape-hiss.wav" at={K.memory} until={K.phone} vol={0.12} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={K.memory + 0.2} vol={0.4} />
      {/* One flash. */}
      <Cue src="soundeffect/foley/laptop-click.wav" at={K.tap} vol={0.6} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.flash} until={K.warm} vol={0.9} fadeOut={0.3} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.flash} vol={0.8} />
      <Cue src="soundeffect/glitch/short-impact-static.mp3" at={K.flash} vol={0.5} />
      <Cue src="soundeffect/human/single-heartbeat.mp3" at={K.warm + 0.3} vol={0.5} />
      {/* The run: the thing screams in every voice behind them. */}
      <Cue src="soundeffect/human/monster-scream.mp3" at={K.run + 0.6} until={K.out} vol={0.35} fadeOut={0.6} />
      <Cue src="soundeffect/human/creature-scream.mp3" at={K.run + 0.9} until={K.out} vol={0.3} fadeOut={0.6} />
      <Cue src="soundeffect/human/whispers.mp3" at={K.run} until={K.out} vol={0.3} fadeOut={0.4} />
      <Cue src="soundeffect/foley/walking-on-stones.mp3" at={K.run} until={K.ankle} vol={0.35} fadeOut={0.2} />
      <Cue src="soundeffect/risers/cinematic-wind-swell.mp3" at={K.run + 2} until={K.ankle} vol={0.4} fadeOut={0.3} />
      <Cue src="soundeffect/human/fast-heartbeat.mp3" at={K.run} until={K.push} vol={0.35} fadeOut={0.3} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.ankle + 0.2} until={K.rule} vol={0.7} fadeOut={0.3} />
      <Cue src="soundeffect/foley/frost-crackle.wav" at={K.ankle + 0.2} vol={0.5} />
      <Cue src="soundeffect/glitch/tape-hiss.wav" at={K.rule} until={K.push} vol={0.12} />
      <Cue src="soundeffect/impacts/cinematic-whoosh-deep-impact.mp3" at={w('s4p5-dhakel', 'मैंने…')} vol={0.55} />
      <Cue src="soundeffect/human/tinnitus-ring.wav" at={K.blackout} until={K.morning + 1} vol={0.12} fadeOut={0.8} />
      {/* Morning: she cries; footsteps; "Apvarg" walks out. */}
      <Cue bed src="soundeffect/risers/cinematic-wind-swell.mp3" at={K.morning} until={K.steps + 1} vol={0.2} fadeIn={0.8} fadeOut={0.6} />
      <Cue src="soundeffect/foley/crow-caw.mp3" at={K.morning + 1} until={K.morning + 3} vol={0.15} fadeOut={0.4} />
      <Cue src="soundeffect/foley/walking-on-stones.mp3" at={K.steps + 0.3} until={K.walkout + 0.6} vol={0.4} fadeOut={0.3} />
      <Cue bed src="sound/music/haunted-slow-orchestra.mp3" at={K.walkout} until={K.tdark} vol={0.16} fadeIn={1} fadeOut={0.4} />
      {/* The train home; the small tunnel; the light; ⚡ his smile. */}
      <Cue bed src="soundeffect/foley/toy-train-run.wav" at={K.train} until={K.tdark} vol={0.32} loop fadeIn={0.4} fadeOut={0.2} />
      <Cue bed src="soundeffect/foley/toy-train-tunnel.wav" at={K.tdark - 0.2} until={K.light} vol={0.45} loop fadeOut={0.3} />
      <Cue bed src="soundeffect/foley/toy-train-run.wav" at={K.light} until={K.inTunnel} vol={0.3} loop fadeIn={0.3} fadeOut={0.3} />
      <Cue src="soundeffect/impacts/glitchy-suspense-hit.mp3" at={K.turnEnd} vol={0.7} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.turnEnd} vol={0.6} />
      {/* The truth: he is still in the tunnel. */}
      <Cue bed src="sound/drones/drone-terror-long-organ.mp3" at={K.inTunnel - 1} until={K.last} vol={0.22} fadeIn={1.2} fadeOut={0.5} />
      <Cue bed src="soundeffect/foley/toy-train-tunnel.wav" at={K.inTunnel} until={K.last} vol={0.12} loop fadeIn={1} fadeOut={0.5} />
      <Cue src="soundeffect/human/whispers.mp3" at={K.inTunnel} until={K.warn + 1} vol={0.15} fadeIn={1} fadeOut={0.5} />
      {/* ⚡ The faceless face. */}
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.final} until={K.black + 0.2} vol={1} fadeOut={0.2} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.final} vol={1} />
      <Cue src="soundeffect/human/creature-scream.mp3" at={K.final + 0.05} until={K.black} vol={0.5} fadeOut={0.15} />
      {/* समाप्त — and, very faintly, the first words of Part 1, so it loops back to the start. */}
      <Cue bed src="sound/music/best2.mp3" at={K.endText} until={END} vol={0.2} fadeIn={1.2} fadeOut={0.8} />
      <Cue src="soundeffect/foley/toy-train-tunnel.wav" at={END - 3.6} until={END} vol={0.2} fadeIn={1} />
      <Cue src={p1.seg('s4p1-cold').file} at={END - 3.1} vol={0.3} />
    </>
  );
};

// ---------- Text (16:9) ----------

// `text` is lib/yt's ytText (centred across 1920, weight 800); the reel's Rozha/title text is weight 400, so
// that is passed explicitly wherever font !== FONT.caption.
const fade = (t: number, a: number, b: number, f = 0.25) => interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);
const redGlow = `0 0 26px rgba(255,40,40,0.6), ${OUTLINE}`;

const Brand: React.FC = () => (
  <div style={{ position: 'absolute', top: 40, right: 48, fontFamily: FONT.caption, fontWeight: 800, fontSize: 28, color: '#ffffff', opacity: 0.55, textShadow: OUTLINE, letterSpacing: 1 }}>
    <span style={{ color: '#ff4a4a' }}>◉</span> @hauntedtoons.horror
  </div>
);

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  if (t < K.hook) els.push(<div key="pv" style={{ ...text(40, '#cfd8e6'), top: 54, opacity: 0.9 }}>पिछले भाग में…</div>);
  if (t >= K.title && t < K.dark) {
    const a = (d: number) => interpolate(t, [K.title + d, K.title + d + 0.35], [0, 1], clamp) * interpolate(t, [K.dark - 0.3, K.dark], [1, 0], clamp);
    els.push(
      <div key="t1" style={{ ...text(40, '#cfd8e6'), top: 250, opacity: a(0), letterSpacing: 2 }}>HauntedToons प्रस्तुत करता है</div>,
      <div key="t2" style={{ ...text(170, '#f4f4f4', FONT.title), fontWeight: 400, top: 330, opacity: a(0.4), transform: `scale(${1 + (1 - a(0.4)) * 0.15})` }}>सुरंग 33</div>,
      <div key="t3" style={{ ...text(54, '#ff3b3b'), top: 580, opacity: a(0.9), textShadow: redGlow }}>भाग 5/5 · एक अंदर, एक बाहर</div>,
    );
  }
  // The clocks sit high, above the subject, as they do in the reel (DishuScream's face starts at frame-y ~210).
  const c1 = fade(t, K.dark + 0.2, K.two + 0.2, 0.3);
  if (c1 > 0) els.push(<div key="c1" style={{ ...text(62, '#ff3b3b', FONT.title), fontWeight: 400, top: 100, opacity: c1, textShadow: redGlow }}>3:21 AM · 12 मिनट बाक़ी</div>);
  const c2 = fade(t, K.out, K.rule, 0.2);
  if (c2 > 0) els.push(<div key="c2" style={{ ...text(120, '#ff3b3b', FONT.title), fontWeight: 400, top: 50, opacity: c2, textShadow: redGlow }}>3:32</div>);
  const c3 = fade(t, K.scream, K.blackout + 0.6, 0.15);
  if (c3 > 0) els.push(<div key="c3" style={{ ...text(130, '#ff3b3b', FONT.title), fontWeight: 400, top: 30, opacity: c3, textShadow: redGlow }}>3:33</div>);
  // End card: everything in the left column; the right half stays free for YouTube's end-screen elements.
  if (t >= K.endText) {
    const a = (d: number, len = 0.6) => interpolate(t, [K.endText + d, K.endText + d + len], [0, 1], clamp);
    els.push(
      <div key="e0" style={{ ...text(130, '#f4f4f4', FONT.title), ...END_COL, fontWeight: 400, top: 90, opacity: a(0.1, 0.9) }}>सुरंग 33</div>,
      <div key="e1" style={{ ...text(72, '#ff3b3b', FONT.title), ...END_COL, fontWeight: 400, top: 262, opacity: a(0.7), textShadow: redGlow }}>समाप्त</div>,
      <div key="e2" style={{ ...text(42), ...END_COL, top: 390, opacity: a(1.8) }}>पूरी सीरीज़ का सबसे डरावना पल कौन सा था? 👇</div>,
      <div key="e5" style={{ ...text(52), ...END_COL, top: 520, opacity: a(2.6) }}>@hauntedtoons.horror</div>,
      <SubscribeButton key="e6" t={t} top={610} opacity={a(3.0)} />,
      <div key="e7" style={{ ...text(38, '#cfd8e6'), ...END_COL, top: 752, opacity: a(3.8) }}>अब भाग 1 दोबारा देखो…<br />और सोचो, ये कहानी कहाँ से सुनाई जा रही थी।</div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<Brand /></AbsoluteFill>;
};

const showCaps = (t: number) => !(t >= K.title && t < K.dark) && t < K.endText;

// ---------- Composition ----------

export const YtS4Part5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const jolt = (t >= K.recap2 && t < K.recap2 + 0.3) || (t >= K.flash && t < K.flash + 0.4) || (t >= K.ankle + 0.2 && t < K.ankle + 0.6)
    || (t >= K.turnEnd && t < K.turnEnd + 0.4) || (t >= K.final && t < K.final + 0.6);
  const shake = jolt ? 30 : t >= K.run && t < K.ankle ? 9 : 2.5;
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <Landscape focus={focusAt(t)}>
        <Camera progress={0} zoom={[1.03, 1.03]} shake={shake}>
          <AbsoluteFill>
            <svg width={1080} height={1920} viewBox="0 0 1080 1920">
              <g style={isMemory(t) ? { filter: 'grayscale(0.7) brightness(0.8)' } : undefined}><Shot t={t} /></g>
            </svg>
          </AbsoluteFill>
        </Camera>
      </Landscape>
      <ColorFlash t={t} at={K.title} color={RED} peak={0.4} dur={0.35} />
      <ColorFlash t={t} at={K.flash} color="#ffffff" peak={1} dur={0.5} />
      <ColorFlash t={t} at={K.ankle + 0.2} color={RED} peak={0.45} dur={0.4} />
      <ColorFlash t={t} at={K.turnEnd} color={RED} peak={0.45} dur={0.4} />
      <ColorFlash t={t} at={K.final} color={RED} peak={0.65} dur={0.5} />
      <Vignette strength={0.85} />
      <Grain opacity={0.08} />
      <Overlays t={t} />
      {showCaps(t) ? <YtCaptions t={t} tl={tl} hidden={[]} /> : null}
      <SoundDesign />
    </AbsoluteFill>
  );
};
