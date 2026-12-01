// कठपुतली — भाग 2/5 "डोर". The mark on his wrist, the lanes that always lead back, Sunny's footage and
// the 1999 cutting, Kesar Bai's ghoomar on threads, ⚡ Munia on his pillow, and his hands pulled up.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S2P2.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import {
  AnklesShot, BedShot, BellsShot, ChaiCloseShot, ChaiShot, CrawlShot, CryShot, CtaShot, DarkShot, EmptyShot, GateShot, GatesShot,
  GhoomarShot, HandsShot, HookShot, JumpShot, KesarShot, keyTimes, LanesShot, NeedleShot, PaperShot, PhoneShot, RecapShot, RunShot,
  SeatedShot, ShareShot, SunnyShot, SunShot, TurnShot, WindowShot, WristsShot, type ShotProps,
} from './shots';

const tl = makeTimeline(tlData as TimelineData);
const K = keyTimes(tl);
const END = tl.duration;

const Black: React.FC<ShotProps> = () => <AbsoluteFill style={{ background: '#000' }} />;
const TOP = 300, LOW = 1480;
const SHOTS: { C: React.FC<ShotProps>; from: number; to: number; fadeIn?: number; fadeOut?: number; captionTop?: number; vignette?: number }[] = [
  { C: HookShot, from: 0, to: K.title, fadeIn: 0, fadeOut: 0, captionTop: LOW, vignette: 0.75 },
  { C: Black, from: K.title, to: K.recap, fadeIn: 0, fadeOut: 0 },
  { C: RecapShot, from: K.recap, to: K.wrists, fadeIn: 0, captionTop: LOW },
  { C: WristsShot, from: K.wrists, to: K.ankles, captionTop: 950 },
  { C: AnklesShot, from: K.ankles, to: K.sun, fadeIn: 0.15, captionTop: 1620, vignette: 0.75 },
  { C: SunShot, from: K.sun, to: K.run, captionTop: LOW, vignette: 0.6 },
  { C: RunShot, from: K.run, to: K.needle, fadeIn: 0.1, captionTop: TOP, vignette: 0.6 },
  { C: NeedleShot, from: K.needle, to: K.seated, fadeIn: 0.15, captionTop: TOP },
  { C: SeatedShot, from: K.seated, to: K.kesar, captionTop: TOP, vignette: 0.7 },
  { C: KesarShot, from: K.kesar, to: K.lanes, captionTop: LOW },
  { C: LanesShot, from: K.lanes, to: K.gate, fadeIn: 0.2, fadeOut: 0, captionTop: LOW, vignette: 0.55 },
  { C: GateShot, from: K.gate, to: K.again[0], fadeIn: 0, fadeOut: 0, captionTop: TOP, vignette: 0.65 },
  { C: GatesShot, from: K.again[0], to: K.chai, fadeIn: 0, captionTop: TOP, vignette: 0.7 },
  { C: ChaiShot, from: K.chai, to: K.chaiClose, captionTop: LOW, vignette: 0.6 },
  { C: ChaiCloseShot, from: K.chaiClose, to: K.empty, fadeIn: 0.15, fadeOut: 0, captionTop: LOW, vignette: 0.7 },
  { C: EmptyShot, from: K.empty, to: K.sunny, fadeIn: 0, captionTop: TOP },
  { C: SunnyShot, from: K.sunny, to: K.share, captionTop: TOP },
  { C: ShareShot, from: K.share, to: K.paper, fadeIn: 0.1, captionTop: LOW },
  { C: PaperShot, from: K.paper, to: K.bells, captionTop: 1720, vignette: 0.75 },
  { C: BellsShot, from: K.bells, to: K.phone, fadeIn: 0.15, captionTop: LOW },
  { C: PhoneShot, from: K.phone, to: K.window, captionTop: LOW },
  { C: WindowShot, from: K.window, to: K.ghoomar, captionTop: LOW },
  { C: GhoomarShot, from: K.ghoomar, to: K.crawl, captionTop: LOW },
  { C: CrawlShot, from: K.crawl, to: K.turn, captionTop: TOP },
  { C: TurnShot, from: K.turn, to: K.bed, fadeIn: 0.15, captionTop: LOW },
  { C: BedShot, from: K.bed, to: K.jump, fadeOut: 0, captionTop: LOW },
  { C: JumpShot, from: K.jump, to: K.cry, fadeIn: 0, fadeOut: 0 },
  { C: CryShot, from: K.cry, to: K.dark, fadeIn: 0, fadeOut: 0, captionTop: LOW },
  { C: DarkShot, from: K.dark, to: K.hands, fadeIn: 0, fadeOut: 0, captionTop: LOW },
  { C: HandsShot, from: K.hands, to: K.cut, fadeIn: 0.2, fadeOut: 0, captionTop: 260 },
  { C: Black, from: K.cut, to: K.cta, fadeIn: 0, fadeOut: 0 },
  { C: CtaShot, from: K.cta, to: END + 1, fadeIn: 0, fadeOut: 0, captionTop: 1360 },
];

// ---------- Sound ----------

const duck = (t: number) => {
  let d = 1;
  for (const s of tl.segments) d = Math.min(d, interpolate(t, [s.start - 0.15, s.start, s.end, s.end + 0.3], [1, 0.45, 0.45, 1], clamp));
  return d;
};
// Silences: the bazaar dying on "बीस साल", before "भैया…", after the bulb dies, at the final cut.
const hush = (t: number) =>
  Math.min(
    interpolate(t, [K.empty - 0.05, K.empty + 0.05, K.sunny, K.sunny + 0.8], [1, 0.03, 0.03, 1], clamp),
    interpolate(t, [K.bed - 0.2, K.bed + 0.4, K.jump, K.jump + 0.5], [1, 0.05, 0.05, 1], clamp),
    interpolate(t, [K.bulbOff, K.bulbOff + 0.05, K.hands, K.hands + 0.6], [1, 0.05, 0.05, 1], clamp),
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

const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {tl.segments.map((s) => (
        <Sequence key={s.id} from={Math.round(s.start * fps)} durationInFrames={Math.ceil(s.fileDuration * fps) + 3} layout="none" name={s.id}>
          <Html5Audio src={staticFile(s.file)} />
        </Sequence>
      ))}

      {/* Morning: the mark, the room, pigeons outside. */}
      <Cue bed src="sound/ambience/soft-wind-interior.mp3" at={0} until={K.title} vol={0.25} />
      <Cue bed src="soundeffect/foley/pigeons.wav" at={0} until={K.title} vol={0.3} />
      <Cue src="soundeffect/human/slow-heartbeat.mp3" at={0.2} until={K.title} vol={0.3} fadeOut={0.3} />
      <Cue src="soundeffect/foley/thread-pull.wav" at={tl.word('s2p2-hook', 'जैसे धागा')} vol={0.35} />
      <Cue src="soundeffect/foley/wood-tak.wav" at={K.title} vol={0.8} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.title} vol={0.9} />
      <Cue src="soundeffect/impacts/cinematic-whoosh-deep-impact.mp3" at={K.title} vol={0.45} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={K.title + 0.03} vol={0.3} />
      <Cue src="soundeffect/glitch/signal-interference.mp3" at={K.recap} until={K.wrists} vol={0.3} />
      <Cue src="soundeffect/glitch/short-impact-static.mp3" at={K.wrists - 0.1} vol={0.35} />

      {/* Wrists, ankles, the first ghunghroo, the sun already up. */}
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={K.wrists} until={K.run} vol={0.3} fadeIn={0.4} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.wrists} until={K.lanes} loop
        volAt={(t) => interpolate(t, [K.wrists, K.sun, K.kesar], [0.2, 0.3, 0.35], clamp)} />
      <Cue src="soundeffect/foley/thread-pull.wav" at={K.ankles + 0.1} vol={0.3} />
      <Cue src="soundeffect/foley/ghunghroo-chhan-2.wav" at={K.rule3 - 0.2} vol={0.6} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.rule3} vol={0.35} />
      <Cue src="soundeffect/foley/temple-bell.wav" at={K.sun + 0.2} vol={0.25} />
      <Cue src="soundeffect/foley/crow-caw.mp3" at={K.sun + 1.4} vol={0.15} />

      {/* Running out through the courtyard; she just keeps sewing. */}
      <Cue src="soundeffect/foley/walking-on-stones.mp3" at={K.run} until={K.needle} vol={0.55} fadeOut={0.2} />
      <Cue src="soundeffect/human/strong-breathing.mp3" at={K.run} until={K.lanes + 6} vol={0.35} fadeOut={0.5} />
      <Cue bed src="soundeffect/foley/pigeons.wav" at={K.run} until={K.lanes} vol={0.3} />
      <Cue src="soundeffect/foley/thread-pull.wav" at={K.needle + 0.3} vol={0.3} />

      {/* The bazaar: every turn, a ghunghroo; every time, the same gate. */}
      <Cue bed src="sound/ambience/bazaar-crowd.mp3" at={K.lanes} until={K.empty} vol={0.5} fadeIn={0.4} loop />
      <Cue bed src="sound/ambience/road-traffic.wav" at={K.lanes} until={K.empty} vol={0.5} loop />
      {K.turns.map((tt, i) => <Cue key={`w${tt}`} src="soundeffect/risers/horror-swish.mp3" at={tt - 0.2} vol={0.5} />)}
      {K.turns.map((tt, i) => <Cue key={`c${tt}`} src={i % 2 ? 'soundeffect/foley/ghunghroo-chhan-2.wav' : 'soundeffect/foley/ghunghroo-chhan.wav'} at={tt} vol={0.55} />)}
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.gate} vol={0.45} />
      <Cue src="soundeffect/foley/ghunghroo-chhan.wav" at={K.gate + 0.05} vol={0.5} />
      {K.again.map((a, i) => <Cue key={`a${a}`} src="soundeffect/impacts/sub-boom.wav" at={a} vol={0.35 + i * 0.1} />)}
      {K.again.map((a, i) => <Cue key={`ac${a}`} src={i % 2 ? 'soundeffect/foley/ghunghroo-chhan.wav' : 'soundeffect/foley/ghunghroo-chhan-2.wav'} at={a + 0.02} vol={0.45 + i * 0.1} />)}
      <Cue src="soundeffect/foley/wood-tak-2.wav" at={K.cupDown + 0.45} vol={0.4} />
      {/* "बीस साल से ख़ाली है": the bazaar is gone in one frame. */}
      <Cue src="sound/ambience/scary-wind.mp3" at={K.empty} until={K.sunny + 0.3} vol={0.25} fadeIn={0.3} fadeOut={0.3} />
      <Cue src="soundeffect/human/tinnitus-ring.wav" at={K.empty + 0.1} vol={0.07} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.empty} until={K.phone} loop
        volAt={(t) => interpolate(t, [K.empty, K.share, K.bells], [0.3, 0.4, 0.45], clamp)} />

      {/* Sunny's call, the footage, the cutting, 21 bells. */}
      <Cue src="soundeffect/glitch/rec-beep.wav" at={K.sunny + 0.1} vol={0.45} />
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={K.sunny} until={K.phone} vol={0.25} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={K.share - 0.05} until={K.share + 0.25} vol={0.3} />
      <Cue src="soundeffect/foley/creaky-wood.mp3" at={K.heads + 0.3} vol={0.35} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.circle + 1.2} vol={0.4} />
      <Cue src="soundeffect/human/slow-heartbeat.mp3" at={K.paper} until={K.phone} vol={0.3} loop fadeOut={0.4} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={K.green} vol={0.3} />
      <Cue src="soundeffect/foley/ghunghroo-chhan.wav" at={K.bells + 0.1} vol={0.4} />
      <Cue src="soundeffect/foley/ghunghroo-chhan-2.wav" at={K.bells + 0.5} vol={0.3} />

      {/* 12:40, second night: the dance is in the courtyard now, and a little girl is singing. */}
      <Cue bed src="sound/ambience/night-crickets-loop.mp3" at={K.phone} until={K.crawl} vol={0.25} fadeIn={0.5} />
      <Cue src="sound/ambience/ghunghroo-dance.wav" at={K.dance} until={K.crawl + 0.2} loop fadeIn={0.4}
        volAt={(t) => interpolate(t, [K.dance, K.ghoomar, K.crawl], [0.3, 0.45, 0.45], clamp) * (duck(t) * 0.5 + 0.5)} />
      <Cue bed src="sound/drones/creepy-organ-drone.mp3" at={K.ghoomar} until={K.bed} vol={0.18} fadeIn={1.5} fadeOut={0.4} />
      <Cue src="soundeffect/foley/thread-pull.wav" at={K.threadsUp} vol={0.25} />
      {/* One thread comes in through the jaali. The dance has stopped. */}
      <Cue src="soundeffect/foley/thread-pull.wav" at={K.bend} vol={0.5} />
      <Cue src="soundeffect/foley/thread-pull.wav" at={K.hole + 0.3} vol={0.45} />
      <Cue src="soundeffect/foley/creaky-wood.mp3" at={K.hole} vol={0.3} />
      {K.taks.map((s, i) => <Cue key={`t${s}`} src={TAK(i)} at={s} vol={0.9} />)}
      {K.taks.map((s, i) => <Cue key={`tb${s}`} src="soundeffect/impacts/sub-boom.wav" at={s} vol={0.2 + i * 0.1} />)}
      {K.hee.map((s, i) => <Cue key={`h${s}`} src={TAK(i + 1)} at={s} vol={0.55} />)}

      {/* In bed: almost nothing. Then "भैया…" at the ear, and ⚡ she's on the pillow. */}
      <Cue src="soundeffect/human/slow-heartbeat.mp3" at={K.bed} until={K.jump - 0.1} vol={0.35} loop />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.jump} vol={1} />
      <Cue src="soundeffect/impacts/door-bang.wav" at={K.jump} vol={0.9} />
      <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={K.jump} vol={0.7} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.jump} vol={0.7} />
      <Cue src="soundeffect/foley/puppets-karak.wav" at={K.jump} until={K.jump + 0.7} vol={0.6} fadeOut={0.1} />
      <Cue src="soundeffect/foley/ghunghroo-chhan.wav" at={K.jump + 0.02} vol={0.85} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={K.jump + 0.03} until={K.jump + 0.35} vol={0.45} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.jump} until={K.bulbOff} vol={0.35} loop />
      {[0.9, 2.2, 3.3].map((d) => <Cue key={`tug${d}`} src="soundeffect/foley/thread-pull.wav" at={K.cry + d - 0.1} vol={0.3} />)}
      {[0.9, 2.2, 3.3].map((d) => <Cue key={`tugc${d}`} src="soundeffect/foley/creaky-wood.mp3" at={K.cry + d} vol={0.22} />)}

      {/* The bulb hums, flickers and dies (power-cut.wav dies 1.7s in). Then the thing up in the dark. */}
      <Cue src="soundeffect/glitch/power-cut.wav" at={K.bulbOff - 1.7} vol={0.5} />
      <Cue src="sound/drones/low-drone-loop.wav" at={K.bulbOff + 0.3} until={K.cut} loop fadeIn={1}
        volAt={(t) => interpolate(t, [K.bulbOff, K.scream, K.yank, K.cut], [0.25, 0.4, 0.55, 0.6], clamp)} />
      {K.syllables.map((s, i) => <Cue key={`sy${s}`} src="soundeffect/impacts/sub-boom.wav" at={s} vol={0.3 + i * 0.1} />)}
      <Cue src="soundeffect/foley/creaky-wood.mp3" at={K.syllables[1] + 0.3} vol={0.3} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.scream} vol={0.9} />
      <Cue src="soundeffect/impacts/door-bang.wav" at={K.scream} vol={0.6} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={K.scream} until={K.scream + 0.3} vol={0.4} />

      {/* His hands: wood creaking in the knuckles, the threads tightening, then the shoulders: करक. */}
      <Cue src="soundeffect/foley/neck-creak.wav" at={K.curl[0]} vol={0.55} />
      <Cue src="soundeffect/foley/wood-tak.wav" at={K.curl[0] + 0.28} vol={0.45} />
      <Cue src="soundeffect/foley/wood-tak-2.wav" at={K.curl[0] + 0.55} vol={0.45} />
      <Cue src="soundeffect/foley/wood-tak.wav" at={K.curl[0] + 0.83} vol={0.5} />
      <Cue src="soundeffect/foley/thread-pull.wav" at={K.raise - 0.2} vol={0.55} />
      <Cue src="soundeffect/foley/thread-pull.wav" at={K.yank - 0.1} vol={0.6} />
      <Cue src="soundeffect/human/strong-breathing.mp3" at={K.hands} until={K.cut} vol={0.3} />
      <Cue src="soundeffect/risers/reverse-riser.wav" at={K.karak - 2} until={K.karak} vol={0.35} />
      <Cue src="soundeffect/foley/neck-creak.wav" at={K.karak - 0.5} vol={0.7} />
      <Cue src="soundeffect/foley/puppets-karak.wav" at={K.karak} until={K.cut} vol={0.7} fadeOut={0.05} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.cut} vol={1} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.cut} vol={0.6} />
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

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const frame = useCurrentFrame();
  const els: React.ReactNode[] = [];

  const hookEnd = tl.seg('s2p2-hook').end;
  const hookOut = interpolate(t, [hookEnd + 0.05, hookEnd + 0.3], [1, 0], clamp);
  if (hookOut > 0) {
    els.push(
      <div key="hook" style={{ ...text(104, RED), top: 330, opacity: hookOut, textShadow: `0 0 30px rgba(224,36,46,0.7), ${OUTLINE}` }}>अपनी कलाई देखो।</div>,
      <div key="hp" style={{ ...text(38, '#e8d8c8'), top: 1700, opacity: 0.8 * hookOut, fontWeight: 400 }}>🎧 हेडफ़ोन लगाकर सुनें</div>,
    );
  }

  if (t >= K.title && t < K.recap) {
    const op = interpolate(t, [K.title, K.title + 0.12, K.recap - 0.3, K.recap], [0, 1, 1, 0], clamp);
    const g = t - K.title < 0.35 ? (random(`tg${frame}`) - 0.5) * 30 : 0;
    els.push(
      <AbsoluteFill key="title" style={{ background: '#000', opacity: op }}>
        <div style={{ ...text(190, '#f3efe6', FONT.title), top: 690, fontWeight: 400, textShadow: `${g}px 0 0 rgba(224,36,46,0.9), ${-g}px 0 0 rgba(60,200,255,0.6), 0 0 40px rgba(179,18,27,0.8)` }}>कठपुतली</div>
        <div style={{ ...text(52, '#c9c2b5'), top: 950, fontWeight: 400, letterSpacing: 4 }}>भाग 2/5 · डोर</div>
      </AbsoluteFill>,
    );
  }

  if (t >= K.recap && t < K.wrists) {
    els.push(<div key="pichhle" style={{ ...text(40, '#cfc8bb'), top: 280, fontWeight: 400, letterSpacing: 2, opacity: 0.85 }}>पिछले भाग में…</div>);
  }

  // Rule 3, and the first ghunghroo on the counter.
  if (t >= K.rule3 && t < K.sun) {
    const op = interpolate(t, [K.rule3, K.rule3 + 0.2, K.sun - 0.2, K.sun], [0, 1, 1, 0], clamp);
    els.push(
      <div key="rule" style={{ position: 'absolute', top: 220, left: 0, width: 1080, opacity: op }}>
        <div style={{ ...text(110, RED, FONT.title), position: 'relative', left: 60, fontWeight: 400, textShadow: `0 0 30px rgba(224,36,46,0.6), ${OUTLINE}` }}>नियम 3</div>
        <div style={{ ...text(52), position: 'relative', left: 60 }}>सूरज उगने से पहले भाग जाना।</div>
      </div>,
    );
  }
  if (t >= K.rule3 - 0.2 && t < K.run) {
    const op = interpolate(t, [K.rule3 - 0.2, K.rule3 + 0.2, K.run - 0.3, K.run], [0, 1, 1, 0], clamp);
    els.push(<div key="bell" style={{ position: 'absolute', top: 120, right: 60, opacity: op, fontFamily: FONT.caption, fontWeight: 800, fontSize: 64, color: '#EBD3A4', textShadow: OUTLINE }}>🔔 1/7</div>);
  }

  // 2nd, 3rd, 5th time at the same gate.
  K.again.forEach((a, i) => {
    const next = i < 2 ? K.again[i + 1] : K.chai;
    if (t < a - 0.05 || t >= next) return;
    const op = interpolate(t, [a - 0.05, a + 0.08], [0, 1], clamp);
    els.push(
      <div key={`ag${i}`} style={{ position: 'absolute', top: 560, width: 1080, textAlign: 'center', opacity: op }}>
        <div style={{ fontFamily: FONT.title, fontSize: 300, lineHeight: 1, color: i === 2 ? 'rgba(224,36,46,0.85)' : 'rgba(255,255,255,0.3)', textShadow: OUTLINE }}>{[2, 3, 5][i]}</div>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 44, color: '#fff', letterSpacing: 6, textShadow: OUTLINE }}>बार</div>
      </div>,
    );
  });

  if (t >= K.bells && t < K.phone) {
    const op = interpolate(t, [K.bells, K.bells + 0.3, K.phone - 0.3, K.phone], [0, 1, 1, 0], clamp);
    els.push(<div key="21" style={{ ...text(260, 'rgba(235,211,164,0.35)', FONT.title), top: 240, opacity: op, fontWeight: 400 }}>21</div>);
  }

  if (t >= K.cta) {
    const a = (d: number, len = 0.6) => interpolate(t, [K.cta + d, K.cta + d + len], [0, 1], clamp);
    const pulse = 1 + Math.sin(t * 5) * 0.03;
    els.push(
      <div key="next" style={{ ...text(60, '#cfc8bb'), top: 400, opacity: a(0.2), fontWeight: 400, letterSpacing: 4 }}>भाग 3</div>,
      <div key="name" style={{ ...text(150, '#f3efe6', FONT.title), top: 470, fontWeight: 400, opacity: a(0.4, 0.9), textShadow: `0 0 40px rgba(179,18,27,0.8), ${OUTLINE}` }}>सात घुँघरू</div>,
      <div key="follow" style={{ position: 'absolute', top: 760, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(1.2) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 66, color: '#fff', padding: '12px 48px', border: `4px solid ${RED}`, borderRadius: 18, background: 'rgba(179,18,27,0.28)', transform: `scale(${pulse})`, textShadow: OUTLINE }}>
          FOLLOW करो — भाग 3 के लिए
        </div>
      </div>,
      <div key="cm" style={{ ...text(48, '#EBD3A4'), top: 1600, opacity: a(2.2) }}>कमेंट करो —<br />केसर बाई इंसान हैं… या कठपुतली?</div>,
    );
  }

  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}</AbsoluteFill>;
};

// ---------- Composition ----------

export const S2Part2: React.FC = () => {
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
      {K.again.map((a) => <ColorFlash key={a} t={t} at={a} color="#ffffff" peak={0.18} dur={0.2} />)}
      <ColorFlash t={t} at={K.jump} peak={0.55} dur={0.35} />
      <ColorFlash t={t} at={K.scream} peak={0.35} dur={0.3} />
      <ColorFlash t={t} at={K.cut} peak={0.25} dur={0.4} />
      <Overlays t={t} />
      <Captions t={t} tl={tl} hidden={[]} top={shot.captionTop} />
      <SoundDesign />
    </AbsoluteFill>
  );
};
