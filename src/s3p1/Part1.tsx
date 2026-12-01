// तेरह दिन — भाग 1/5 "दिन 1" (v3, the user's script), told in काठ-छाप (woodcut). Chinu talks to his muddy
// feet; the will is to change; morning, he's dead with his eyes open — three knocks under the bed, his
// face turns, ⚡ the saankal slams; mirrors covered, five fingers press through a cloth; four secrets; the
// crows won't eat, "इच्छा नहीं… हिसाब", a crow turns its head right round; midnight, the diya dies, the
// empty khadaun walk, Kamla's reflection stays and smiles in his voice — ⚡ hands on the glass; morning,
// muddy khadaun at the tulsi, and mud on Amma's feet too.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S3P1.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { prog } from '../lib/shot-utils';
import { PAPER, PrintFrame, RED, WoodDefs } from '../lib/wc';
import {
  AmmaClose, AmmaFeet, BedClose, Black, BodyRoom, CARD, ChinuAtDoor, ChinuSmile, ColdOpen, CorridorWalk, Courtyard, CoverMirror, CrowEye,
  Dinner, DiyaOut, EndCards, FaceCut, Fist, KamlaDoor, KhadaunNight, KhadaunTulsi, MilkHand, MilkSide, MirrorScene, NightHouse, NightReading,
  OtherSide, PanditShot, Rooftop, SaankalShot, ScareFace, SUSPECTS, Suspects, TeaDoor, UnderBed, WindowCrow,
} from '../lib/wc-p1';

const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg;
const END = tl.duration;
const ease = (p: number) => p * p * (3 - 2 * p);

const K = {
  khat1: s('s3p1-chinu0').end + 1.0,
  khat2: s('s3p1-chinu0').end + 1.7,
  lean: s('s3p1-mitti').end + 0.1,
  corridor: s('s3p1-hook').end + 0.15,
  dinner: s('s3p1-vasiyat').start - 2.1,
  dinClose: s('s3p1-vasiyat').start + 1.0,
  dinFaces: s('s3p1-vasiyat').start + 3.2,
  milk: s('s3p1-vasiyat').end + 0.15,
  fist: s('s3p1-vasiyat').end + 1.45,
  kdoor: s('s3p1-vasiyat').end + 2.75,
  house: s('s3p1-neend').start - 0.05,
  dawn: s('s3p1-neend').start + 2.3,
  tea: s('s3p1-neend').end + 0.35,
  bed: s('s3p1-chai').end + 0.4,
  milkSide: s('s3p1-chai').end + 2.6,
  leanIn: s('s3p1-chai').end + 4.0,
  under: s('s3p1-chai').end + 5.6,
  knocks: [s('s3p1-chai').end + 6.0, s('s3p1-chai').end + 6.9, s('s3p1-chai').end + 7.8],
  musicOff: s('s3p1-chai').end + 8.3,
  turned: s('s3p1-chai').end + 9.0,
  saankal: s('s3p1-chai').end + 11.9,
  body: s('s3p1-wail').start + 0.1,
  cover: s('s3p1-aaine').start + 2.3,
  marks: s('s3p1-aaine').end + 0.2,
  suspects: s('s3p1-chaar').start - 0.4,
  cards: [s('s3p1-ramesh-n').start, s('s3p1-sunita-n').start, s('s3p1-kamla-n').start, s('s3p1-chinu-n').start],
  rameshCut: [s('s3p1-ramesh').start - 0.1, s('s3p1-ramesh').end + 0.4],
  sunitaCut: [s('s3p1-sunita').start - 0.1, s('s3p1-sunita').end + 0.5],
  kamlaCut: [s('s3p1-kamla').start - 0.1, s('s3p1-kamla').end + 0.4],
  chinuDoor: s('s3p1-chinu-n').start + 1.3,
  otherSide: s('s3p1-darwaza').start - 0.2,
  roof: s('s3p1-darwaza').end + 1.15,
  pandit: s('s3p1-pandit').start - 0.1,
  amma: s('s3p1-amma').start - 0.2,
  leave: s('s3p1-amma').end + 0.6,
  winCrow: s('s3p1-amma').end + 2.5,
  crowEye: s('s3p1-sir').start - 2.1,
  night: s('s3p1-sir').start - 0.01,
  diyaOut: s('s3p1-sir').end + 1.3,
  khadaun: s('s3p1-sir').end + 4.2,
  mirror: s('s3p1-sir').end + 7.9,
  slam: s('s3p1-mirror').end + 1.6,
  morning: s('s3p1-mirror').end + 2.8,
  courtyard: s('s3p1-chinu').start - 0.2,
  smile: s('s3p1-chinu2').start - 0.3,
  faces: s('s3p1-chinu2').end + 0.2,
  row: s('s3p1-chinu2').end + 2.6,
  feet: s('s3p1-chinu2').end + 4.1,
  end: s('s3p1-end').start - 0.2,
};
const KHAT_CORRIDOR = 1.15, KHAT_NIGHT = 0.8;
const within = (t: number, [a, b]: number[]) => t >= a && t < b;

// ---------- Picture ----------

const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t < K.corridor) return <ColdOpen t={t} lean={-ease(prog(t, K.lean, K.lean + 0.5))} push={ease(prog(t, K.lean + 0.5, K.corridor))} />;
  if (t < K.dinner) return <CorridorWalk t={t} start={K.corridor} />;
  if (t < K.dinClose) return <Dinner t={t} shot="wide" />;
  if (t < K.dinFaces) return <Dinner t={t} shot="close" />;
  if (t < K.milk) return <Dinner t={t} shot="faces" />;
  if (t < K.fist) return <MilkHand t={t} />;
  if (t < K.kdoor) return <Fist t={t} />;
  if (t < K.house) return <KamlaDoor t={t} />;
  if (t < K.tea) return <NightHouse t={t} dawn={ease(prog(t, K.dawn, K.dawn + 1.2))} />;
  if (t < K.bed) return <TeaDoor t={t} drop={0} />;
  if (t < K.milkSide) return <BedClose t={t} turn={0} />;
  if (t < K.leanIn) return <MilkSide t={t} />;
  if (t < K.under) return <BedClose t={t} turn={0} lean={ease(prog(t, K.leanIn, K.leanIn + 1.0))} />;
  if (t < K.turned) return <UnderBed t={t} knocks={K.knocks} dark={ease(prog(t, K.knocks[2] + 0.3, K.turned))} />;
  if (t < K.saankal) return <BedClose t={t} turn={1} lean={1} />;
  if (t < K.body) return <SaankalShot t={t} p={prog(t, K.saankal, K.saankal + 0.6)} />;
  if (t < K.cover) return <BodyRoom t={t} start={K.body} />;
  if (t < K.suspects) return <CoverMirror t={t} p={prog(t, K.cover, K.cover + 2.2)} marks={prog(t, K.marks, K.marks + 2.0)} />;
  if (within(t, K.rameshCut)) return <FaceCut n={1} t={t} mood="angry" />;
  if (within(t, K.sunitaCut)) return <FaceCut n={2} t={t} mood="stern" lookY={0.6} prop="glass" />;
  if (within(t, K.kamlaCut)) return <FaceCut n={3} t={t} mood="worried" look={0} />;
  if (t >= K.chinuDoor && t < K.otherSide) return <ChinuAtDoor t={t} />;
  if (t >= K.otherSide && t < K.roof) return <OtherSide t={t} />;
  if (t < K.roof) return <Suspects t={t} times={K.cards} />;
  if (t < K.pandit) return <Rooftop t={t} land={K.roof + 0.2} leave={1e9} />;
  if (t < K.amma) return <PanditShot t={t} />;
  if (t < K.leave - 0.3) return <AmmaClose t={t} push={prog(t, K.amma, K.leave)} />;
  if (t < K.winCrow) return <Rooftop t={t} land={K.roof + 0.2} leave={K.leave} />;
  if (t < K.crowEye) return <WindowCrow t={t} turn={ease(prog(t, K.winCrow + 0.5, K.crowEye - 0.5))} />;
  if (t < K.night) return <CrowEye t={t} p={prog(t, K.crowEye, K.night)} />;
  if (t < K.diyaOut) return <NightReading t={t} headAt={K.night + 1.0} />;
  if (t < K.khadaun - 0.4) return <DiyaOut t={t} p={prog(t, K.diyaOut, K.diyaOut + 1.8)} />;
  if (t < K.khadaun) return <Black />;
  if (t < K.mirror) return <KhadaunNight t={t} start={K.khadaun} />;
  if (t < K.morning) {
    if (t >= K.slam + 0.05 && t < K.slam + 0.13) return <g><Black /><ScareFace t={t} p={0.6} /></g>;
    return <MirrorScene t={t} start={K.mirror} slam={K.slam} />;
  }
  if (t < K.courtyard) return <KhadaunTulsi t={t} push={prog(t, K.morning, K.courtyard)} />;
  if (t < K.smile) return <Courtyard t={t} row={false} />;
  if (t < K.faces) return <ChinuSmile t={t} push={prog(t, K.smile, K.faces)} />;
  if (t < K.row) {
    const i = Math.min(2, Math.floor((t - K.faces) / 0.8));
    return <FaceCut n={i + 1} t={t} mood={(['worried', 'guilty', 'scared'] as const)[i]} />;
  }
  if (t < K.feet) return <Courtyard t={t} row />;
  if (t < K.end) return <AmmaFeet t={t} />;
  return <EndCards t={t} />;
};

// ---------- Sound ----------

const duck = (t: number) => {
  let d = 1;
  for (const g of tl.segments) if (!g.overlay) d = Math.min(d, interpolate(t, [g.start - 0.15, g.start, g.end, g.end + 0.3], [1, 0.45, 0.45, 1], clamp));
  return d;
};
// Music: the 3s hush after Chinu's first words; off from the knocks to the funeral; near-silence at
// midnight; dead silence from the mirror's words to the slam.
const musicGate = (t: number) => {
  if (t > s('s3p1-chinu0').end && t < s('s3p1-mitti').start) return 0.35;
  if (t > K.musicOff && t < K.body) return interpolate(t, [K.musicOff, K.musicOff + 0.3], [1, 0], clamp);
  if (t >= K.body && t < K.body + 2) return interpolate(t, [K.body, K.body + 2], [0, 1], clamp);
  if (t > s('s3p1-mirror').end && t < K.morning) return 0;
  if (t > K.diyaOut && t <= s('s3p1-mirror').end) return 0.35;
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

const VOICE_VOL: Record<string, (t: number) => number> = {
  's3p1-wail': (t) => (t > s('s3p1-aaine').start - 0.1 ? 0.45 : 0.85),
};
const steps = (from: number, to: number, rate: number) => {
  const out: number[] = [];
  for (let m = 1; from + (m * 0.5) / rate < to; m++) out.push(from + (m * 0.5) / rate);
  return out;
};

const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  const X = 120; // the music crossfade, as the night begins
  return (
    <>
      {tl.segments.map((g) => (
        <Sequence key={g.id} from={Math.round(g.start * fps)} durationInFrames={Math.ceil(g.fileDuration * fps) + 3} layout="none" name={g.id}>
          <Html5Audio src={staticFile(g.file)} volume={(f) => (VOICE_VOL[g.id] ? VOICE_VOL[g.id](g.start + f / fps) : 1)} />
        </Sequence>
      ))}
      {/* Music: best1 rising through the day, crossfading into best2 for the night. */}
      <Cue bed src="sound/music/best1.mp3" at={0} until={X + 1.5} fadeOut={1.5}
        volAt={(t) => 0.34 * musicGate(t) * interpolate(t, [0, 3, 40, 90], [0.7, 1, 0.85, 0.75], clamp)} />
      <Cue bed src="sound/music/best2.mp3" at={X - 1.5} until={END} fadeIn={1.5} fadeOut={1.2}
        volAt={(t) => 0.24 * musicGate(t) * interpolate(t, [X, K.morning, K.end, END], [1, 0.9, 1.25, 1.25], clamp)} />
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={0} until={END} vol={0.3} loop fadeOut={1} />
      {/* Cold open: mud dripping, his khadaun, the flame bending. */}
      <Cue src="soundeffect/foley/well-drip.wav" at={1.8} vol={0.25} />
      <Cue src="soundeffect/foley/wood-tak.wav" at={K.khat1} vol={0.7} />
      <Cue src="soundeffect/foley/wood-tak.wav" at={K.khat2} vol={0.7} />
      <Cue src="soundeffect/foley/diya-flame-flutter.wav" at={K.lean - 0.2} until={K.corridor} vol={0.5} />
      <Cue src="soundeffect/risers/mysterious-swoosh.mp3" at={K.corridor - 0.6} vol={0.35} />
      {steps(K.corridor, K.dinner, KHAT_CORRIDOR).map((at, i) => <Cue key={`kc${i}`} src="soundeffect/foley/wood-tak.wav" at={at} vol={0.55} />)}
      {/* The night before: a clock. */}
      <Cue bed src="soundeffect/foley/clock-tick-tock.mp3" at={K.house} until={K.tea} vol={0.3} fadeIn={0.3} fadeOut={0.3} />
      {/* The closed room: heartbeat, three knocks under the bed, his neck turning, ⚡ the saankal. */}
      <Cue src="soundeffect/human/slow-heartbeat.mp3" at={K.bed} until={K.turned} vol={0.35} fadeIn={0.5} />
      {K.knocks.map((at, i) => <Cue key={`kn${i}`} src="soundeffect/foley/wood-hit.mp3" at={at} vol={0.75} />)}
      <Cue src="soundeffect/foley/neck-creak.wav" at={K.turned + 0.05} vol={0.7} />
      <Cue src="soundeffect/human/creepy-heavy-breathing.mp3" at={K.turned + 0.3} until={K.saankal} vol={0.25} fadeOut={0.2} />
      <Cue src="soundeffect/impacts/door-bang.wav" at={K.saankal + 0.2} vol={1} />
      <Cue src="soundeffect/foley/old-door-lock.mp3" at={K.saankal + 0.2} vol={0.9} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.saankal + 0.2} until={K.body} vol={1} fadeOut={0.1} />
      <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={K.saankal + 0.2} until={K.body} vol={0.8} fadeOut={0.1} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.saankal + 0.2} vol={0.8} />
      {/* The funeral: a clock, then the five fingers. */}
      <Cue bed src="soundeffect/foley/clock-tick-tock.mp3" at={K.body} until={K.marks} vol={0.25} fadeIn={0.5} fadeOut={0.3} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={K.marks + 0.2} vol={0.35} />
      <Cue src="soundeffect/human/whispers.mp3" at={K.marks} until={K.suspects} vol={0.2} fadeIn={0.4} fadeOut={0.4} />
      {/* Four secrets: each card stamped, each face flashing for two frames. */}
      {K.cards.map((at, i) => <Cue key={`cd${i}`} src="soundeffect/foley/wood-hit.mp3" at={at} vol={0.6} />)}
      {K.cards.map((at, i) => <Cue key={`cf${i}`} src="soundeffect/glitch/short-impact-static.mp3" at={at + 0.2} vol={0.4} />)}
      <Cue src="soundeffect/human/creepy-heavy-breathing.mp3" at={K.otherSide} until={K.roof} vol={0.35} fadeIn={0.3} fadeOut={0.4} />
      {/* The crows. */}
      {[0, 0.2, 0.4, 0.6].map((d, i) => <Cue key={`w${i}`} src="soundeffect/foley/wing-flaps.wav" at={K.roof + 0.2 + d} vol={0.45} />)}
      <Cue src="soundeffect/foley/crow-caw.mp3" at={K.roof + 0.5} until={K.roof + 2.6} vol={0.5} fadeOut={0.2} />
      {[0, 0.15, 0.3].map((d, i) => <Cue key={`wl${i}`} src="soundeffect/foley/wing-flaps.wav" at={K.leave + d} vol={0.5} />)}
      <Cue src="soundeffect/foley/raven-call.mp3" at={K.leave + 0.1} until={K.leave + 1.8} vol={0.4} fadeOut={0.3} />
      <Cue src="soundeffect/foley/neck-creak.wav" at={K.winCrow + 1.2} vol={0.6} />
      <Cue src="soundeffect/foley/neck-creak.wav" at={K.winCrow + 2.6} vol={0.6} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={K.crowEye} vol={0.4} />
      {/* Midnight: the diya dies, the empty khadaun walk, the mirror — ⚡ hands on the glass. */}
      <Cue src="soundeffect/risers/flame-out-swoosh.mp3" at={K.diyaOut + 0.6} vol={0.6} />
      {steps(K.khadaun, K.mirror + 0.8, KHAT_NIGHT).map((at, i) => <Cue key={`kh${i}`} src="soundeffect/foley/wood-tak.wav" at={at} vol={0.7} />)}
      <Cue src="soundeffect/risers/mysterious-swoosh.mp3" at={K.mirror + 1.3} vol={0.3} />
      <Cue src="soundeffect/human/tinnitus-ring.wav" at={K.mirror + 3.6} until={s('s3p1-mirror').start} vol={0.1} fadeIn={0.5} fadeOut={0.3} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.slam} until={K.morning} vol={1} fadeOut={0.1} />
      <Cue src="soundeffect/glitch/glass-crack.wav" at={K.slam} vol={0.9} />
      <Cue src="soundeffect/impacts/door-bang.wav" at={K.slam} vol={0.8} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.slam} vol={0.8} />
      {/* Morning. */}
      <Cue src="soundeffect/foley/crow-caw.mp3" at={K.morning + 0.4} until={K.morning + 2.2} vol={0.2} fadeOut={0.4} />
      <Cue src="soundeffect/foley/well-drip.wav" at={K.morning + 1.2} vol={0.3} />
      {[0, 1, 2].map((i) => <Cue key={`f${i}`} src="soundeffect/foley/wood-tak.wav" at={K.faces + i * 0.8} vol={0.55} />)}
      <Cue src="soundeffect/foley/water-splash.mp3" at={K.row} until={K.end} vol={0.15} fadeIn={0.3} fadeOut={0.4} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={K.feet + 0.2} vol={0.35} />
      <Cue src="soundeffect/risers/mysterious-swoosh.mp3" at={K.end} vol={0.35} />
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

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  const title = fade(t, K.corridor + 0.1, K.dinner - 0.1, 0.3);
  if (title > 0) els.push(
    <div key="title" style={{ ...text(150, PAPER, FONT.title), top: 560, opacity: title }}>तेरह दिन<br /><span style={{ color: RED, fontSize: 90 }}>दिन 1</span></div>,
  );
  if (t >= K.suspects && t < K.roof) {
    SUSPECTS.forEach((c, i) => {
      const at = K.cards[i];
      if (t < at || within(t, K.rameshCut) || within(t, K.sunitaCut) || within(t, K.kamlaCut) || t >= K.chinuDoor) return;
      const [x, y] = CARD[i];
      els.push(
        <div key={`l${i}`} style={{ position: 'absolute', left: x - 10, top: y + 586, width: 460, textAlign: 'center', opacity: interpolate(t, [at, at + 0.2], [0, 1], clamp), textShadow: OUTLINE }}>
          <div style={{ fontFamily: FONT.title, fontSize: 46, color: PAPER, lineHeight: 1.1 }}>{c.name} <span style={{ fontFamily: FONT.caption, fontSize: 30, color: '#cfc6b4' }}>({c.who})</span></div>
          <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 32, color: RED, lineHeight: 1.2 }}>{c.why}</div>
        </div>,
      );
    });
  }
  if (t >= K.end) {
    const a = (d: number, len = 0.5) => interpolate(t, [K.end + d, K.end + d + len], [0, 1], clamp);
    els.push(
      <div key="e1" style={{ ...text(96, PAPER, FONT.title), top: 300, opacity: a(0.1) }}>क़ातिल कौन है?</div>,
      <div key="e2" style={{ ...text(72, RED, FONT.title), top: 470, opacity: a(1.3) }}>और अम्मा क्या जानती हैं?</div>,
      <div key="e3" style={{ ...text(56, '#cfc6b4', FONT.title), top: 1240, opacity: a(2.4) }}>दिन 1 समाप्त — <span style={{ color: RED }}>12 दिन बाक़ी</span></div>,
      <div key="e4" style={{ ...text(48), top: 1360, opacity: a(3.0) }}>1, 2, 3, 4… या अम्मा? कमेंट करो 👇</div>,
      <div key="e5" style={{ position: 'absolute', top: 1520, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(3.6) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 50, color: PAPER, padding: '12px 40px', border: `4px solid ${RED}`, background: 'rgba(210,42,30,0.22)', transform: `scale(${1 + Math.sin(t * 5) * 0.03})`, textShadow: OUTLINE }}>
          FOLLOW करो — दिन 4
        </div>
      </div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}</AbsoluteFill>;
};

const onGrid = (t: number) => t >= K.suspects && t < K.chinuDoor && !within(t, K.rameshCut) && !within(t, K.sunitaCut) && !within(t, K.kamlaCut);
const captionTop = (t: number) => (onGrid(t) ? 150 : 210);

// ---------- Composition ----------

export const S3Part1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const shake = (t >= K.saankal + 0.2 && t < K.body) || (t >= K.slam && t < K.morning) ? 34 : 2.5;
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
      <ColorFlash t={t} at={K.saankal + 0.2} color={RED} peak={0.6} dur={0.4} />
      <ColorFlash t={t} at={K.slam} color={RED} peak={0.65} dur={0.45} />
      {K.cards.map((at, i) => <ColorFlash key={i} t={t} at={at + 0.2} color={RED} peak={0.25} dur={0.12} />)}
      <Overlays t={t} />
      {t < K.end ? <Captions t={t} tl={tl} hidden={[]} top={captionTop(t)} /> : null}
      <SoundDesign />
    </AbsoluteFill>
  );
};
