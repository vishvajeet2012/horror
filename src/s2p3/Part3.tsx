// कठपुतली — भाग 3/5 "सात घुँघरू". Danced on strings till the mangla aarti, two ghunghroo by morning,
// Gangaram's legend of Bhanwar Lal Bhaat, ⚡ the puppet with his face, his feet walking him back, and
// ⚡ the mirror that smiles while he screams.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S2P3.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import {
  AartiShot, Ankle1Shot, Ankle3Shot, BeltShot, BoliShot, CtaShot, CutBeltShot, DanceShot, DarbarShot, DoorShot, FaceShot, FeetShot,
  GangaramShot, HookShot, JointsShot, keyTimes, MirrorShot, MorningShot, MuniaShot, RecapShot, ResistShot, ScreamShot, ShopShot,
  ShopsTurnShot, SmileShot, TurnShot, type ShotProps,
} from './shots';

const tl = makeTimeline(tlData as TimelineData);
const K = keyTimes(tl);
const END = tl.duration;

const Black: React.FC<ShotProps> = () => <AbsoluteFill style={{ background: '#000' }} />;
const TOP = 300, LOW = 1480;
const SHOTS: { C: React.FC<ShotProps>; from: number; to: number; fadeIn?: number; fadeOut?: number; captionTop?: number; vignette?: number }[] = [
  { C: HookShot, from: 0, to: K.title, fadeIn: 0, fadeOut: 0, captionTop: LOW },
  { C: Black, from: K.title, to: K.recap, fadeIn: 0, fadeOut: 0 },
  { C: RecapShot, from: K.recap, to: K.dance, fadeIn: 0, captionTop: LOW },
  { C: DanceShot, from: K.dance, to: K.ankle1, captionTop: TOP },
  { C: Ankle1Shot, from: K.ankle1, to: K.joints, fadeIn: 0, captionTop: TOP },
  { C: JointsShot, from: K.joints, to: K.munia, fadeIn: 0.1, captionTop: LOW },
  { C: MuniaShot, from: K.munia, to: K.resist, fadeIn: 0, captionTop: LOW },
  { C: ResistShot, from: K.resist, to: K.aarti, captionTop: TOP },
  { C: AartiShot, from: K.aarti, to: K.morning, fadeIn: 0.6, captionTop: TOP, vignette: 0.7 },
  { C: MorningShot, from: K.morning, to: K.shop, fadeIn: 0.6, captionTop: TOP, vignette: 0.75 },
  { C: ShopShot, from: K.shop, to: K.g1, captionTop: TOP, vignette: 0.7 },
  { C: GangaramShot, from: K.g1, to: K.darbar, fadeIn: 0.15, captionTop: LOW, vignette: 0.75 },
  { C: DarbarShot, from: K.darbar, to: K.rule5, captionTop: LOW },
  { C: GangaramShot, from: K.rule5, to: K.boli, captionTop: LOW, vignette: 0.85 },
  { C: BoliShot, from: K.boli, to: K.turnStart, captionTop: TOP },
  { C: TurnShot, from: K.turnStart, to: K.face, fadeIn: 0.2, fadeOut: 0, captionTop: LOW },
  { C: FaceShot, from: K.face, to: K.evening, fadeIn: 0, captionTop: LOW },
  { C: FeetShot, from: K.evening, to: K.shops, captionTop: TOP },
  { C: ShopsTurnShot, from: K.shops, to: K.door, captionTop: TOP, vignette: 0.75 },
  { C: DoorShot, from: K.door, to: K.belt, captionTop: LOW },
  { C: BeltShot, from: K.belt, to: K.cutBelt, captionTop: LOW },
  { C: CutBeltShot, from: K.cutBelt, to: K.mirror, fadeIn: 0.3, captionTop: LOW },
  { C: MirrorShot, from: K.mirror, to: K.scream, fadeIn: 0.15, fadeOut: 0, captionTop: 1560 },
  { C: ScreamShot, from: K.scream, to: K.reflection, fadeIn: 0, fadeOut: 0, captionTop: LOW },
  { C: SmileShot, from: K.reflection, to: K.ankle3, fadeIn: 0, fadeOut: 0, captionTop: 1560 },
  { C: Ankle3Shot, from: K.ankle3, to: K.cut, fadeIn: 0, fadeOut: 0, captionTop: TOP },
  { C: Black, from: K.cut, to: K.cta, fadeIn: 0, fadeOut: 0 },
  { C: CtaShot, from: K.cta, to: END + 1, fadeIn: 0, fadeOut: 0, captionTop: 1360 },
];

// ---------- Sound ----------

const duck = (t: number) => {
  let d = 1;
  for (const s of tl.segments) d = Math.min(d, interpolate(t, [s.start - 0.15, s.start, s.end, s.end + 0.3], [1, 0.45, 0.45, 1], clamp));
  return d;
};
// Silences: the boli stopping at the aarti bells, before the puppet turns, after "याद नहीं", before
// the reflection speaks, at the final cut.
const hush = (t: number) =>
  Math.min(
    interpolate(t, [K.turnStart - 0.3, K.turnStart, K.jump, K.jump + 0.4], [1, 0.05, 0.05, 1], clamp),
    interpolate(t, [K.blank + 0.6, K.blank + 1.2, K.cutBelt, K.cutBelt + 0.8], [1, 0.03, 0.03, 1], clamp),
    interpolate(t, [K.putla - 0.9, K.putla - 0.6, K.putla, K.putla + 0.3], [1, 0.05, 0.05, 1], clamp),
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

const TAK = (i: number) => (i % 2 ? 'soundeffect/foley/wood-tak-2.wav' : 'soundeffect/foley/wood-tak.wav');
const CHHAN = (i: number) => (i % 2 ? 'soundeffect/foley/ghunghroo-chhan-2.wav' : 'soundeffect/foley/ghunghroo-chhan.wav');
const STEPS = Array.from({ length: 12 }).map((_, i) => K.evening + 0.2 + i / 1.3).filter((s) => s < K.shops);

const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {tl.segments.map((s) => (
        <Sequence key={s.id} from={Math.round(s.start * fps)} durationInFrames={Math.ceil(s.fileDuration * fps) + 3} layout="none" name={s.id}>
          <Html5Audio src={staticFile(s.file)} />
        </Sequence>
      ))}

      {/* The forced dance: the boli plays, he jerks; from the hook until the aarti bells stop it. */}
      <Cue bed src="soundeffect/human/boli-tune.wav" at={0} until={K.title} vol={0.35} loop />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={0} until={K.title} vol={0.3} loop />
      {[0.6, 1.5, 2.4].map((d, i) => <Cue key={`hc${d}`} src={CHHAN(i)} at={d} vol={0.35} />)}
      <Cue src="soundeffect/foley/wood-tak.wav" at={K.title} vol={0.8} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.title} vol={0.9} />
      <Cue src="soundeffect/impacts/cinematic-whoosh-deep-impact.mp3" at={K.title} vol={0.45} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={K.title + 0.03} vol={0.3} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.recap} until={K.bells} loop
        volAt={(t) => interpolate(t, [K.recap, K.munia, K.hours], [0.3, 0.45, 0.5], clamp)} />
      <Cue src="soundeffect/human/boli-tune.wav" at={K.dance} until={K.bells + 0.15} loop fadeOut={0.12}
        volAt={(t) => interpolate(t, [K.dance, K.dance + 1, K.resist, K.hours], [0, 0.4, 0.4, 0.3], clamp) * (duck(t) * 0.6 + 0.4)} />
      <Cue src="soundeffect/foley/neck-creak.wav" at={K.neck} vol={0.6} />
      <Cue src="soundeffect/foley/ghunghroo-chhan.wav" at={K.leg + 0.25} vol={0.5} />
      <Cue src="soundeffect/foley/ghunghroo-chhan-2.wav" at={K.ankle1} vol={0.85} />
      <Cue src="soundeffect/foley/ghunghroo-chhan.wav" at={K.ankle1 + 0.5} vol={0.6} />
      {K.jerks.map((j, i) => <Cue key={`j${j}`} src={TAK(i)} at={j} vol={0.55} />)}
      <Cue src="soundeffect/foley/neck-creak.wav" at={K.karak - 1.1} vol={0.6} />
      <Cue src="soundeffect/foley/puppets-karak.wav" at={K.karak} until={K.karak + 0.5} vol={0.55} fadeOut={0.1} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.karak} vol={0.45} />
      <Cue src="soundeffect/human/fast-heartbeat.mp3" at={K.munia} until={K.bells} vol={0.3} loop fadeOut={0.5} />
      {/* Hours of pulling: threads creak, he strains, the clock races. */}
      <Cue src="soundeffect/foley/thread-pull.wav" at={K.resist + 0.3} vol={0.5} />
      <Cue src="soundeffect/foley/thread-pull.wav" at={K.resist + 2.0} vol={0.5} />
      <Cue src="soundeffect/foley/creaky-wood.mp3" at={K.resist + 1.2} vol={0.35} />
      <Cue src="soundeffect/human/strong-breathing.mp3" at={K.resist} until={K.bells} vol={0.4} fadeOut={0.4} />
      <Cue src="soundeffect/foley/clock-tick-tock.mp3" at={K.hours} until={K.aarti} vol={0.45} />
      {/* Mangla aarti: conch, bells, and the boli stops dead. */}
      <Cue src="soundeffect/foley/shankh.wav" at={K.bells - 0.4} vol={0.45} />
      <Cue src="soundeffect/foley/temple-bell.wav" at={K.bells} vol={0.65} />
      <Cue src="soundeffect/foley/temple-bell.wav" at={K.bells + 1.9} vol={0.4} />
      <Cue src="soundeffect/risers/flame-out-swoosh.mp3" at={K.slack} vol={0.35} />
      <Cue bed src="sound/ambience/soft-wind-interior.mp3" at={K.bells} until={K.shop} vol={0.2} fadeIn={1} />

      {/* Morning: two ghunghroo. */}
      <Cue bed src="soundeffect/foley/pigeons.wav" at={K.morning} until={K.shop} vol={0.3} fadeIn={0.8} />
      <Cue src="soundeffect/foley/ghunghroo-chhan-2.wav" at={K.second - 0.1} vol={0.6} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.second} vol={0.3} />

      {/* Gangaram's shop; the legend. */}
      <Cue bed src="sound/ambience/bazaar-crowd.mp3" at={K.shop} until={K.turnStart} vol={0.22} fadeIn={0.5} fadeOut={0.5} loop />
      <Cue src="soundeffect/foley/wood-dominoes.mp3" at={K.drop + 0.45} vol={0.8} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={tl.word('s2p3-g1', 'सौ बासठ') - 0.1} vol={0.35} />
      <Cue src="sound/music/haunted-slow-orchestra.mp3" at={K.darbar} until={K.rule5 + 0.5} vol={0.25} fadeIn={0.8} fadeOut={0.6} />
      <Cue src="soundeffect/glitch/tape-hiss.wav" at={K.darbar} until={K.rule5} vol={0.1} loop />
      <Cue src="soundeffect/human/boli-giggle.wav" at={K.nostrings[1]} vol={0.3} />
      <Cue src="soundeffect/foley/neck-creak.wav" at={K.wood[0] + 0.6} vol={0.5} />
      <Cue src="soundeffect/foley/ghunghroo-chhan.wav" at={tl.word('s2p3-g3', 'घुँघरू उगे')} vol={0.35} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={tl.word('s2p3-g3', 'सातवें')} vol={0.4} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.rule5} until={K.turnStart} vol={0.3} loop fadeIn={0.5} />
      <Cue src="soundeffect/human/boli-tune.wav" at={tl.word('s2p3-g4', 'वो सीटी') - 0.1} until={tl.word('s2p3-g4', 'वो सीटी') + 1.0} vol={0.25} fadeOut={0.4} />

      {/* ⚡ The puppet with his face turns. */}
      <Cue src="soundeffect/foley/neck-creak.wav" at={K.turnStart + 0.1} vol={0.7} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.jump} vol={1} />
      <Cue src="soundeffect/impacts/door-bang.wav" at={K.jump} vol={0.85} />
      <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={K.jump} vol={0.6} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.jump} vol={0.7} />
      <Cue src="soundeffect/foley/wood-tak.wav" at={K.jump} vol={1} />
      <Cue src="soundeffect/foley/ghunghroo-chhan.wav" at={K.jump + 0.02} vol={0.8} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={K.jump + 0.03} until={K.jump + 0.35} vol={0.45} />
      <Cue src="soundeffect/human/slow-heartbeat.mp3" at={K.face} until={K.evening} vol={0.35} loop fadeOut={0.3} />

      {/* Evening: his feet walk him back, a ghunghroo on every step; the shop puppets turn. */}
      <Cue bed src="sound/ambience/city-night.mp3" at={K.evening} until={K.belt} vol={0.55} fadeIn={0.5} fadeOut={0.5} />
      {STEPS.map((s, i) => <Cue key={`st${s}`} src={CHHAN(i)} at={s} vol={0.4} />)}
      <Cue src="soundeffect/foley/walking-on-stones.mp3" at={K.evening} until={K.shops} vol={0.35} />
      {[0.3, 0.9, 1.6, 2.2, 3.0].map((d, i) => <Cue key={`pt${d}`} src={TAK(i)} at={K.shops + d} vol={0.35} />)}
      <Cue src="soundeffect/foley/creaky-wood.mp3" at={K.shops + 0.5} vol={0.35} />
      <Cue src="soundeffect/foley/creaky-door-open.mp3" at={K.door} vol={0.5} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.door} until={K.blank + 1} vol={0.3} loop />

      {/* 12:40: the whistle, then nothing. */}
      <Cue src="soundeffect/human/boli-tune.wav" at={K.whistle - 0.2} until={K.blank + 1.2} vol={0.5} fadeOut={0.6} />
      <Cue src="soundeffect/foley/ghunghroo-chhan.wav" at={K.whistle + 0.6} vol={0.4} />

      {/* The mirror. */}
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={K.cutBelt} until={K.cut} vol={0.35} fadeIn={0.6} />
      <Cue src="soundeffect/human/fast-heartbeat.mp3" at={K.mirror} until={K.reflection} vol={0.45} loop />
      <Cue src="soundeffect/human/tinnitus-ring.wav" at={K.scream} vol={0.1} />
      <Cue src="soundeffect/human/strong-breathing.mp3" at={K.scream} until={K.reflection} vol={0.5} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.reflection} until={K.cut} loop
        volAt={(t) => interpolate(t, [K.reflection, K.putla], [0.3, 0.5], clamp)} />
      <Cue src="soundeffect/glitch/glass-crack.wav" at={K.putla + 0.08} vol={1} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.putla} vol={0.85} />
      <Cue src="soundeffect/impacts/door-bang.wav" at={K.putla} vol={0.7} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.putla} vol={0.6} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={K.putla + 0.02} until={K.putla + 0.4} vol={0.45} />
      <Cue src="soundeffect/human/boli-giggle.wav" at={K.putlaEnd + 0.1} vol={0.75} />
      <Cue src="soundeffect/foley/ghunghroo-chhan.wav" at={K.ankle3 + 0.3} vol={0.85} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.ankle3 + 0.3} vol={0.5} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.cut} vol={1} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.cut} vol={0.5} />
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

const Badge: React.FC<{ n: number; op: number }> = ({ n, op }) => (
  <div style={{ position: 'absolute', top: 120, right: 60, opacity: op, fontFamily: FONT.caption, fontWeight: 800, fontSize: 64, color: '#EBD3A4', textShadow: OUTLINE }}>🔔 {n}/7</div>
);

const RuleCard: React.FC<{ n: number; line: React.ReactNode; op: number; top?: number }> = ({ n, line, op, top = 200 }) => (
  <div style={{ position: 'absolute', top, left: 0, width: 1080, opacity: op }}>
    <div style={{ ...text(110, RED, FONT.title), position: 'relative', left: 60, fontWeight: 400, textShadow: `0 0 30px rgba(224,36,46,0.6), ${OUTLINE}` }}>नियम {n}</div>
    <div style={{ ...text(52), position: 'relative', left: 60 }}>{line}</div>
  </div>
);

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const frame = useCurrentFrame();
  const els: React.ReactNode[] = [];
  const win = (a: number, b: number, f = 0.2) => interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);

  const hookOut = interpolate(t, [K.title - 0.25, K.title], [1, 0], clamp);
  if (hookOut > 0) {
    els.push(
      <div key="hook" style={{ ...text(84), top: 260, opacity: hookOut }}>
        अगर आपके पैर…<br />
        <span style={{ color: RED, textShadow: `0 0 30px rgba(224,36,46,0.7), ${OUTLINE}` }}>आपकी मर्ज़ी के बिना<br />नाचने लगें?</span>
      </div>,
      <div key="hp" style={{ ...text(38, '#c8d0e8'), top: 1720, opacity: 0.8 * hookOut, fontWeight: 400 }}>🎧 हेडफ़ोन लगाकर सुनें</div>,
    );
  }

  if (t >= K.title && t < K.recap) {
    const op = interpolate(t, [K.title, K.title + 0.12, K.recap - 0.3, K.recap], [0, 1, 1, 0], clamp);
    const g = t - K.title < 0.35 ? (random(`tg${frame}`) - 0.5) * 30 : 0;
    els.push(
      <AbsoluteFill key="title" style={{ background: '#000', opacity: op }}>
        <div style={{ ...text(190, '#f3efe6', FONT.title), top: 690, fontWeight: 400, textShadow: `${g}px 0 0 rgba(224,36,46,0.9), ${-g}px 0 0 rgba(60,200,255,0.6), 0 0 40px rgba(179,18,27,0.8)` }}>कठपुतली</div>
        <div style={{ ...text(52, '#c9c2b5'), top: 950, fontWeight: 400, letterSpacing: 4 }}>भाग 3/5 · सात घुँघरू</div>
      </AbsoluteFill>,
    );
  }
  if (t >= K.recap && t < K.dance) els.push(<div key="pichhle" style={{ ...text(40, '#cfc8bb'), top: 240, fontWeight: 400, letterSpacing: 2, opacity: 0.85 }}>पिछले भाग में…</div>);

  if (t >= K.ankle1 - 0.1 && t < K.joints) els.push(<Badge key="b1" n={1} op={win(K.ankle1 - 0.1, K.joints)} />);
  if (t >= K.munia && t < K.resist) els.push(<RuleCard key="r4" n={4} op={win(K.munia, K.resist)} line={<>सीटी बजे…<br />तो पैर ज़मीन से मत उठाना।</>} />);
  if (t >= K.second - 0.3 && t < K.shop) els.push(<Badge key="b2" n={2} op={win(K.second - 0.3, K.shop)} />);
  if (t >= K.rule5 && t < K.boli) {
    const op = win(K.rule5, K.boli);
    els.push(
      <RuleCard key="r5" n={5} op={op} line={<>7 घुँघरू = 7 रातें</>} top={180} />,
      <div key="bells" style={{ position: 'absolute', top: 470, width: 1080, textAlign: 'center', opacity: op, fontSize: 64, letterSpacing: 6 }}>
        {Array.from({ length: 7 }).map((_, i) => <span key={i} style={{ opacity: i < 2 ? 1 : 0.25 }}>🔔</span>)}
      </div>,
    );
  }
  if (t >= K.ankle3 && t < K.cut) els.push(<Badge key="b3" n={3} op={interpolate(t, [K.ankle3 + 0.3, K.ankle3 + 0.5], [0, 1], clamp)} />);

  if (t >= K.cta) {
    const a = (d: number, len = 0.6) => interpolate(t, [K.cta + d, K.cta + d + len], [0, 1], clamp);
    const pulse = 1 + Math.sin(t * 5) * 0.03;
    els.push(
      <div key="next" style={{ ...text(60, '#cfc8bb'), top: 400, opacity: a(0.2), fontWeight: 400, letterSpacing: 4 }}>भाग 4</div>,
      <div key="name" style={{ ...text(170, '#f3efe6', FONT.title), top: 470, fontWeight: 400, opacity: a(0.4, 0.9), textShadow: `0 0 40px rgba(179,18,27,0.8), ${OUTLINE}` }}>कारख़ाना</div>,
      <div key="follow" style={{ position: 'absolute', top: 760, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(1.2) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 66, color: '#fff', padding: '12px 48px', border: `4px solid ${RED}`, borderRadius: 18, background: 'rgba(179,18,27,0.28)', transform: `scale(${pulse})`, textShadow: OUTLINE }}>
          FOLLOW करो — भाग 4 के लिए
        </div>
      </div>,
      <div key="cm" style={{ ...text(48, '#EBD3A4'), top: 1600, opacity: a(2.2) }}>कमेंट करो —<br />आईने वाला अभय… असली है या पुतला?</div>,
    );
  }

  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}</AbsoluteFill>;
};

// ---------- Composition ----------

export const S2Part3: React.FC = () => {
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
      <ColorFlash t={t} at={K.title} peak={0.35} dur={0.4} />
      <ColorFlash t={t} at={K.karak} color="#ffffff" peak={0.15} dur={0.2} />
      <ColorFlash t={t} at={K.bells} color="#ffe0a0" peak={0.2} dur={0.8} />
      <ColorFlash t={t} at={K.jump} peak={0.55} dur={0.35} />
      <ColorFlash t={t} at={K.putla} peak={0.45} dur={0.35} />
      <ColorFlash t={t} at={K.cut} peak={0.25} dur={0.4} />
      <Overlays t={t} />
      <Captions t={t} tl={tl} hidden={[]} top={shot.captionTop} />
      <SoundDesign />
    </AbsoluteFill>
  );
};
