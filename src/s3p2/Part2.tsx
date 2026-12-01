// तेरह दिन — भाग 2/5 "दूध का गिलास" (days 2-4, the user's script), in काठ-छाप. The glass slides to Sunita:
// "कितनी गोलियाँ?"; the khadaun get out of a locked room and his voice comes through the wall; Chinu's
// "दीदी" says don't open the mirror — a girl stands upside down behind Sunita; eight pills gone, an empty
// strip in Kamla's bag, Amma's water runs red; night 4, the milk spills into a child's footprints,
// "मैंने अकेले नहीं पिया था" — ⚡ the figure in the chair; "जो नीचे सोती है" — ⚡ a muddy little hand;
// morning, Amma presses a silver anklet back into the earth: "अम्मा… दीदी को फिर क्यों दबा दिया?"
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S3P2.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { prog } from '../lib/shot-utils';
import { PAPER, PrintFrame, RED, WoodDefs } from '../lib/wc';
import { AmmaClose, Black, Courtyard, EndCards, FaceCut, KhadaunTulsi } from '../lib/wc-p1';
import {
  AmmaHands, ChairFigure, ChinuMirror, ChinuMorning, EmptyBehind, EmptyRoom, GlassClose, KamlaBag, Kitchen, KhadaunInside, LockedDoor,
  MirrorGirl, RedWater, Soil, StripClose, SunitaEar, SunitaWakes, TulsiNight, WallFace,
} from '../lib/wc-p2';

const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg;
const END = tl.duration;
const ease = (p: number) => p * p * (3 - 2 * p);

const K = {
  turn: 2.2,
  khats: [0.6, 1.2, 1.8],
  slide: 2.6,
  glassVo: s('s3p2-goliyan').start,
  react: s('s3p2-goliyan').start + 2.4,
  hush: s('s3p2-goliyan').end,
  giggle: s('s3p2-giggle').start - 0.1,
  black: s('s3p2-giggle').end + 0.15,
  title: s('s3p2-giggle').end + 0.35,
  day2: s('s3p2-din2').start - 0.35,
  inside: s('s3p2-din2').end - 2.8,
  lock: s('s3p2-lock').start - 0.2,
  locked: s('s3p2-lock').end - 0.2,
  midnight: s('s3p2-lock').end + 0.8,
  knocks: [s('s3p2-lock').end + 1.2, s('s3p2-lock').end + 1.8, s('s3p2-lock').end + 2.4, s('s3p2-lock').end + 3.4, s('s3p2-lock').end + 4.0],
  opens: s('s3p2-wall').start - 3.3,
  empty: s('s3p2-wall').start - 2.5,
  wall: s('s3p2-wall').start - 0.1,
  day3: s('s3p2-din3').start - 1.1,
  sunq: s('s3p2-sunq').start - 0.1,
  chinuA: s('s3p2-aaina').start - 0.15,
  lift: s('s3p2-aaina').end + 0.1,
  girl: s('s3p2-aaina').end + 2.3,
  payal: s('s3p2-aaina').end + 3.3,
  behind: s('s3p2-aaina').end + 5.3,
  strip: s('s3p2-rgoli').start - 0.15,
  rameshF: s('s3p2-rgoli').start + 1.35,
  sunitaF: s('s3p2-scry').start - 0.6,
  kamlaF: s('s3p2-chhe').start - 0.45,
  bag: s('s3p2-chhe').end + 0.15,
  row: s('s3p2-ngoli').start - 0.15,
  red: s('s3p2-ngoli').end + 0.1,
  wake: s('s3p2-doodh').start - 6.5,
  clinks: [s('s3p2-doodh').start - 5.7, s('s3p2-doodh').start - 5.1, s('s3p2-doodh').start - 4.5],
  night: s('s3p2-doodh').start - 3.5,
  tip: s('s3p2-doodh').end + 0.4,
  musicOff: s('s3p2-akele').start - 3.4,
  bend: s('s3p2-akele').start - 2.8,
  ear: s('s3p2-akele').start - 0.1,
  js1: s('s3p2-scream').start - 0.55,
  dark1: s('s3p2-scream').end - 0.1,
  tulsi: s('s3p2-cdidi').start - 3.6,
  below: s('s3p2-dekha').start - 0.65,
  kamla: s('s3p2-kkis').start - 0.45,
  point: s('s3p2-neeche').start - 0.65,
  swell: s('s3p2-neeche').end + 0.15,
  marks: s('s3p2-neeche').end + 2.85,
  hush2: s('s3p2-neeche').end + 5.4,
  js2: s('s3p2-bahar').start - 0.15,
  dark2: s('s3p2-bahar').end + 0.2,
  dawn: s('s3p2-subah').start - 1.5,
  anklet: s('s3p2-subah').end - 1.3,
  chinuM: s('s3p2-dabaya').start - 0.2,
  stop: s('s3p2-dabaya').end + 0.1,
  ammaFace: s('s3p2-dabaya').end + 1.4,
  end: s('s3p2-end').start - 0.15,
};

// ---------- Picture ----------

const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t < K.turn) return <Kitchen t={t} sunita="back" />;
  if (t < K.glassVo) return <Kitchen t={t} sunita="turned" glass={ease(prog(t, K.slide, K.glassVo - 0.1))} />;
  if (t < K.react) return <GlassClose t={t} face={0} />;
  if (t < K.hush) return <Kitchen t={t} sunita="turned" glass={1} />;
  if (t < K.black) return <GlassClose t={t} face={t >= K.giggle ? ease(prog(t, K.giggle, K.giggle + 0.4)) : 0} />;
  if (t < K.day2) return <Black />;
  if (t < K.inside) return <KhadaunTulsi t={t} push={prog(t, K.day2, K.inside)} />;
  if (t < K.lock) return <KhadaunInside t={t} />;
  if (t < K.midnight) return <LockedDoor t={t} night={false} ramesh shut={ease(prog(t, K.locked - 0.4, K.locked))} />;
  if (t < K.opens) {
    const kn = Math.max(0, ...K.knocks.map((kt) => (t >= kt && t < kt + 0.25 ? 1 - (t - kt) / 0.25 : 0)));
    return <LockedDoor t={t} night knock={kn} />;
  }
  if (t < K.empty) return <LockedDoor t={t} night ramesh shut={1 - ease(prog(t, K.opens + 0.2, K.opens + 0.7))} />;
  if (t < K.wall) return <EmptyRoom t={t} />;
  if (t < K.day3) return <WallFace t={t} p={prog(t, K.wall, K.wall + 2.0)} />;
  if (t < K.sunq) return <ChinuMirror t={t} who="chinu" />;
  if (t < K.chinuA) return <ChinuMirror t={t} who="sunita" />;
  if (t < K.lift) return <ChinuMirror t={t} who="chinu" />;
  if (t < K.behind) return <MirrorGirl t={t} slip={ease(prog(t, K.lift + 0.2, K.lift + 1.9))} girl={ease(prog(t, K.girl, K.girl + 0.5))} />;
  if (t < K.strip) return <EmptyBehind t={t} />;
  if (t < K.rameshF) return <StripClose t={t} />;
  if (t < K.sunitaF) return <FaceCut n={1} t={t} mood="angry" />;
  if (t < K.kamlaF) return <FaceCut n={2} t={t} mood="worried" look={-0.5} lookY={0.4} />;
  if (t < K.bag) return <FaceCut n={3} t={t} mood="stern" look={0.5} />;
  if (t < K.row) return <KamlaBag t={t} push={prog(t, K.bag, K.row)} />;
  if (t < K.red) return <Courtyard t={t} row />;
  if (t < K.wake) return <RedWater t={t} red={ease(prog(t, K.red + 0.8, K.red + 3.0))} cover={ease(prog(t, K.red + 3.6, K.red + 5.0))} />;
  if (t < K.night) return <SunitaWakes t={t} />;
  if (t < K.bend) return <Kitchen t={t} sunita="none" full pills tip={ease(prog(t, K.tip, K.tip + 0.35))} prints={prog(t, K.tip + 0.8, K.tip + 4.2)} />;
  if (t < K.js1) return <SunitaEar t={t} him={ease(prog(t, K.ear, K.ear + 0.8))} />;
  if (t < K.dark1) return <ChairFigure t={t} p={prog(t, K.js1, K.js1 + 0.3)} />;
  if (t < K.tulsi) return <Black />;
  if (t < K.below) return <TulsiNight t={t} chinu kamla={0} />;
  if (t < K.kamla) return <Soil t={t} swell={0} marks={0} grab={0} />;
  if (t < K.point) return <TulsiNight t={t} chinu kamla={ease(prog(t, K.kamla, K.kamla + 0.5))} />;
  if (t < K.swell) return <TulsiNight t={t} chinu kamla={1} point={ease(prog(t, K.point, K.point + 0.6))} />;
  if (t < K.js2) return <Soil t={t} swell={ease(prog(t, K.swell, K.marks))} marks={prog(t, K.marks, K.marks + 2.0)} grab={0} />;
  if (t < K.dark2) return <Soil t={t} swell={1} marks={1} grab={ease(prog(t, K.js2, K.js2 + 0.2))} />;
  if (t < K.dawn) return <Black />;
  if (t < K.anklet) return <RedWater t={t} red={0} cover={1} soul={false} />;
  if (t < K.chinuM) return <AmmaHands t={t} press={ease(prog(t, K.anklet + 0.8, K.chinuM - 0.4))} stop={false} />;
  if (t < K.stop) return <ChinuMorning t={t} />;
  if (t < K.ammaFace) return <AmmaHands t={t} press={0.85} stop />;
  if (t < K.end) return <AmmaClose t={t} push={prog(t, K.ammaFace, K.end)} />;
  return <EndCards t={t} />;
};

// ---------- Sound ----------

const duck = (t: number) => {
  let d = 1;
  for (const g of tl.segments) if (!g.overlay) d = Math.min(d, interpolate(t, [g.start - 0.15, g.start, g.end, g.end + 0.3], [1, 0.45, 0.45, 1], clamp));
  return d;
};
// Silences: two seconds after his question; dead quiet from the bend to the figure; from the fingers to
// the hand; only Chinu's voice at the end, then nothing.
const musicGate = (t: number) => {
  if (t > K.hush && t < K.giggle) return 0;
  if (t > K.musicOff && t < K.dark1) return interpolate(t, [K.musicOff, K.musicOff + 0.4], [1, 0], clamp);
  if (t > K.marks && t < K.dark2) return interpolate(t, [K.marks, K.marks + 0.4], [1, 0], clamp);
  if (t > K.chinuM - 0.5) return interpolate(t, [K.chinuM - 0.5, K.chinuM + 0.5], [1, 0], clamp);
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
      {/* Music: best2 for the cold open, best1 through the days, best2 again for the night. */}
      <Cue bed src="sound/music/best2.mp3" at={0} until={K.day2 + 1} fadeOut={1} volAt={(t) => 0.2 * musicGate(t)} />
      <Cue bed src="sound/music/best1.mp3" at={K.day2} until={K.wake + 1} fadeIn={1.2} fadeOut={1.2} volAt={(t) => 0.3 * musicGate(t)} />
      <Cue bed src="sound/music/best2.mp3" at={K.wake} until={END} fadeIn={1.5} fadeOut={1} volAt={(t) => 0.22 * musicGate(t)} />
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={0} until={END} vol={0.3} loop fadeOut={1} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.night} until={END} loop vol={0.18} fadeIn={1} fadeOut={1} />
      {/* Cold open: milk boiling, his khadaun, the glass sliding to her, a girl laughing inside it. */}
      <Cue src="soundeffect/foley/deep-water-bubbles.mp3" at={0} until={K.black} vol={0.25} fadeOut={0.3} />
      {K.khats.map((at, i) => <Cue key={`k${i}`} src="soundeffect/foley/wood-tak.wav" at={at} vol={0.7} />)}
      <Cue src="soundeffect/foley/glass-slide.wav" at={K.slide} vol={0.7} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.black} vol={0.6} />
      {/* Day 2: the lock, knocking inside, the lock opening, the wall. */}
      <Cue src="soundeffect/foley/old-door-lock.mp3" at={K.locked - 0.3} vol={0.7} />
      {K.knocks.map((at, i) => <Cue key={`n${i}`} src="soundeffect/foley/wood-tak.wav" at={at} vol={0.5} />)}
      <Cue src="soundeffect/foley/old-door-lock.mp3" at={K.opens + 0.2} vol={0.6} />
      <Cue src="soundeffect/foley/creaky-door-open.mp3" at={K.opens + 0.5} vol={0.45} />
      <Cue src="soundeffect/foley/creaky-wood.mp3" at={K.wall} vol={0.4} />
      <Cue src="soundeffect/human/whispers.mp3" at={K.wall + 0.2} until={K.day3} vol={0.2} fadeOut={0.4} />
      {/* Day 3: the cloth, the anklet, her turn. */}
      <Cue src="soundeffect/risers/mysterious-swoosh.mp3" at={K.lift + 0.2} vol={0.3} />
      <Cue src="soundeffect/foley/payal.wav" at={K.payal} vol={0.7} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={K.girl} vol={0.35} />
      <Cue src="soundeffect/risers/horror-swish.mp3" at={K.behind - 0.2} vol={0.35} />
      {/* Day 4: pills; the bag; the red water. */}
      <Cue src="soundeffect/foley/laptop-click.wav" at={K.strip + 0.1} vol={0.4} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={K.bag + 0.3} vol={0.3} />
      <Cue src="soundeffect/foley/water-splash.mp3" at={K.red} until={K.wake} vol={0.25} fadeOut={0.5} />
      <Cue src="soundeffect/human/slow-heartbeat.mp3" at={K.red + 0.8} until={K.wake} vol={0.3} fadeOut={0.4} />
      {/* Night 4: the clock, the clinks, the glass, the milk, the steps; the whisper; ⚡ the figure. */}
      <Cue src="soundeffect/foley/clock-tick-tock.mp3" at={K.wake} until={K.night} vol={0.35} />
      {K.clinks.map((at, i) => <Cue key={`c${i}`} src="soundeffect/foley/steel-clink.wav" at={at} vol={0.55} />)}
      <Cue src="soundeffect/foley/steel-clink.wav" at={K.tip + 0.25} vol={0.9} />
      <Cue src="soundeffect/foley/water-splash.mp3" at={K.tip + 0.3} until={K.tip + 1.8} vol={0.4} fadeOut={0.4} />
      <Cue src="soundeffect/foley/footsteps-mud-puddle.mp3" at={K.tip + 1.0} until={K.musicOff} vol={0.35} fadeOut={0.3} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.js1} until={K.dark1} vol={1} fadeOut={0.1} />
      <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={K.js1} until={K.dark1} vol={0.8} fadeOut={0.1} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.js1} vol={0.8} />
      {/* Under the tulsi: crickets, a heartbeat, the earth moving, an anklet inside it; ⚡ the hand. */}
      <Cue src="sound/ambience/night-crickets-loop.mp3" at={K.tulsi} until={K.marks} vol={0.25} loop fadeIn={0.5} fadeOut={0.05} />
      <Cue src="soundeffect/human/slow-heartbeat.mp3" at={K.kamla} until={K.marks} vol={0.35} />
      <Cue src="soundeffect/foley/soil-shift.wav" at={K.swell} vol={0.7} />
      <Cue src="soundeffect/foley/payal.wav" at={K.swell + 0.9} vol={0.5} />
      <Cue src="soundeffect/foley/payal.wav" at={K.swell + 2.0} vol={0.4} />
      <Cue src="soundeffect/foley/soil-shift.wav" at={K.marks} vol={0.4} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.js2} until={K.dark2} vol={1} fadeOut={0.1} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.js2} vol={0.8} />
      <Cue src="soundeffect/foley/soil-shift.wav" at={K.js2} vol={0.9} />
      {/* Morning: the earth pressed flat, the anklet pushed under. */}
      <Cue src="soundeffect/foley/crow-caw.mp3" at={K.dawn + 0.4} until={K.dawn + 2.4} vol={0.2} fadeOut={0.4} />
      <Cue src="soundeffect/foley/soil-shift.wav" at={K.anklet + 0.8} vol={0.4} />
      <Cue src="soundeffect/foley/payal.wav" at={K.anklet + 1.0} vol={0.35} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={K.ammaFace} vol={0.3} />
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
  const title = fade(t, K.title, K.day2 - 0.05, 0.3);
  if (title > 0) els.push(<div key="title" style={{ ...text(150, PAPER, FONT.title), top: 640, opacity: title }}>तेरह दिन<br /><span style={{ color: RED, fontSize: 84 }}>दिन 2 से 4</span></div>);
  els.push(
    <Stamp key="d2" t={t} a={K.day2 + 0.1} b={K.day2 + 2.6}>दिन 2</Stamp>,
    <Stamp key="d3" t={t} a={K.day3 + 0.1} b={K.day3 + 2.6}>दिन 3</Stamp>,
    <Stamp key="d4" t={t} a={K.strip + 0.1} b={K.strip + 2.6}>दिन 4</Stamp>,
    <Stamp key="n4" t={t} a={K.wake + 0.1} b={K.wake + 2.6}>चौथी रात · <span style={{ color: RED }}>2:00</span></Stamp>,
  );
  if (t >= K.end) {
    const a = (d: number, len = 0.5) => interpolate(t, [K.end + d, K.end + d + len], [0, 1], clamp);
    els.push(
      <div key="e1" style={{ ...text(84, PAPER, FONT.title), top: 280, opacity: a(0.1) }}>तुलसी के नीचे कौन है…</div>,
      <div key="e2" style={{ ...text(66, RED, FONT.title), top: 440, opacity: a(1.6) }}>और अम्मा किसका सच छुपा रही हैं?</div>,
      <div key="e3" style={{ ...text(54, '#cfc6b4', FONT.title), top: 1240, opacity: a(2.8) }}>दिन 4 समाप्त — <span style={{ color: RED }}>9 दिन बाक़ी</span></div>,
      <div key="e4" style={{ ...text(46), top: 1350, opacity: a(3.3) }}>सुनीता, कमला… या अम्मा? कमेंट करो 👇</div>,
      <div key="e5" style={{ position: 'absolute', top: 1500, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(3.9) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 46, color: PAPER, padding: '12px 36px', border: `4px solid ${RED}`, background: 'rgba(210,42,30,0.22)', transform: `scale(${1 + Math.sin(t * 5) * 0.03})`, textShadow: OUTLINE }}>
          अगला भाग: दिन 5–7 · "तुलसी के नीचे"
        </div>
      </div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}</AbsoluteFill>;
};

// ---------- Composition ----------

export const S3Part2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const shake = (t >= K.js1 && t < K.dark1) || (t >= K.js2 && t < K.dark2) ? 34 : 2.5;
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
      <ColorFlash t={t} at={K.js2} color={RED} peak={0.65} dur={0.45} />
      <ColorFlash t={t} at={K.girl} color={RED} peak={0.12} dur={0.2} />
      <Overlays t={t} />
      {t < K.end ? <Captions t={t} tl={tl} hidden={[]} top={210} /> : null}
      <SoundDesign />
    </AbsoluteFill>
  );
};
