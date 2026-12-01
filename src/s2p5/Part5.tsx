// कठपुतली — भाग 5/5 "सूत्रधार" (finale). The face-off, Kesar Bai's confession and sacrifice, the whole
// haveli dancing, Munia's cut, ⚡ the Sutradhar's unfinished face, the whistle snapped, the thread-rain,
// Munia freed; Abhay takes the crossbar and becomes the new keeper; ⚡ "पधारो सा।"
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S2P5.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import {
  AfterShot, CrawlShot, EndCardShot, FaceShot, FallShot, FightShot, FinalShot, FreeShot, GrabShot, HookShot, JerkShot, KesarCryShot,
  KesarShot, keyTimes, PickShot, RainShot, RecapShot, ScareShot, ScreamShot, SeventhShot, SnipShot, TiredShot, WhistleShot, YoursShot,
  type ShotProps,
} from './shots';

const tl = makeTimeline(tlData as TimelineData);
const K = keyTimes(tl);
const END = tl.duration;

const Black: React.FC<ShotProps> = () => <AbsoluteFill style={{ background: '#000' }} />;
const TOP = 300, LOW = 1480;
const SHOTS: { C: React.FC<ShotProps>; from: number; to: number; fadeIn?: number; fadeOut?: number; captionTop?: number; vignette?: number }[] = [
  { C: HookShot, from: 0, to: K.title, fadeIn: 0, fadeOut: 0, captionTop: LOW },
  { C: Black, from: K.title, to: K.recap, fadeIn: 0, fadeOut: 0 },
  { C: RecapShot, from: K.recap, to: K.whistle, fadeIn: 0, captionTop: LOW },
  { C: WhistleShot, from: K.whistle, to: K.jerk, captionTop: LOW },
  { C: JerkShot, from: K.jerk, to: K.kesar, fadeOut: 0.2, captionTop: TOP },
  { C: KesarShot, from: K.kesar, to: K.kesarCry, captionTop: LOW },
  { C: KesarCryShot, from: K.kesarCry, to: K.snip, captionTop: LOW },
  { C: SnipShot, from: K.snip, to: K.scream, fadeIn: 0, fadeOut: 0 },
  { C: ScreamShot, from: K.scream, to: K.fall, fadeIn: 0, fadeOut: 0, captionTop: LOW },
  { C: FallShot, from: K.fall, to: K.fight, fadeIn: 0, captionTop: LOW },
  { C: FightShot, from: K.fight, to: K.grab, fadeIn: 0, fadeOut: 0, captionTop: LOW },
  { C: GrabShot, from: K.grab, to: K.jump, fadeIn: 0, fadeOut: 0, captionTop: TOP },
  { C: FaceShot, from: K.jump, to: K.rain, fadeIn: 0, captionTop: LOW },
  { C: RainShot, from: K.rain, to: K.free, captionTop: TOP },
  { C: FreeShot, from: K.free, to: K.crawl, fadeIn: 0.6, captionTop: LOW, vignette: 0.7 },
  { C: CrawlShot, from: K.crawl, to: K.pick, captionTop: TOP },
  { C: PickShot, from: K.pick, to: K.seventh, captionTop: LOW },
  { C: SeventhShot, from: K.seventh, to: K.after, captionTop: TOP },
  { C: AfterShot, from: K.after, to: K.tired, fadeIn: 0.6, captionTop: LOW },
  { C: TiredShot, from: K.tired, to: K.yours, captionTop: LOW },
  { C: YoursShot, from: K.yours, to: K.final, fadeIn: 0, captionTop: LOW },
  { C: FinalShot, from: K.final, to: K.scare, fadeIn: 0.2, fadeOut: 0, captionTop: LOW },
  { C: ScareShot, from: K.scare, to: K.black, fadeIn: 0, fadeOut: 0 },
  { C: Black, from: K.black, to: K.endCard, fadeIn: 0, fadeOut: 0 },
  { C: EndCardShot, from: K.endCard, to: END + 1, fadeIn: 0, fadeOut: 0 },
];

// ---------- Sound ----------

const duck = (t: number) => {
  let d = 1;
  for (const s of tl.segments) d = Math.min(d, interpolate(t, [s.start - 0.15, s.start, s.end, s.end + 0.3], [1, 0.45, 0.45, 1], clamp));
  return d;
};
// Silences: after the thread-rain, before the carved face opens its eyes, before the last scare, after it.
const hush = (t: number) =>
  Math.min(
    interpolate(t, [tl.seg('s2p5-rain').end - 0.4, tl.seg('s2p5-rain').end, K.free + 0.4, K.free + 1.4], [1, 0.05, 0.05, 1], clamp),
    interpolate(t, [K.eyesOpen - 0.8, K.eyesOpen - 0.5, K.eyesOpen, K.eyesOpen + 0.5], [1, 0.05, 0.05, 1], clamp),
    interpolate(t, [K.scare - 0.4, K.scare - 0.25, K.scare, K.scare + 0.1], [1, 0.05, 0.05, 1], clamp),
    interpolate(t, [K.black - 0.05, K.black, K.endCard + 0.5, K.endCard + 2.0], [1, 0.02, 0.02, 1], clamp),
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

const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {tl.segments.map((s) => (
        // The last line's reverb tail is cut so the final scare lands in real silence.
        <Sequence key={s.id} from={Math.round(s.start * fps)} layout="none" name={s.id}
          durationInFrames={s.id === 's2p5-final' ? Math.round((K.scare - 0.25 - s.start) * fps) : Math.ceil(s.fileDuration * fps) + 3}>
          <Html5Audio src={staticFile(s.file)} volume={(f) => (s.id === 's2p5-final' ? Math.min(1, Math.max(0, (K.scare - 0.25 - s.start - f / fps) / 0.15)) : 1)} />
        </Sequence>
      ))}

      {/* Face-off. */}
      <Cue bed src="sound/drones/low-drone-loop.wav" at={0} until={K.fight} loop
        volAt={(t) => interpolate(t, [0, K.jerk, K.kesar, K.scream], [0.3, 0.4, 0.35, 0.5], clamp)} />
      <Cue bed src="sound/ambience/termites.wav" at={0} until={K.fight} vol={0.25} loop />
      <Cue src="soundeffect/human/slow-heartbeat.mp3" at={0.3} until={K.title} vol={0.35} loop />
      <Cue src="soundeffect/foley/wood-tak.wav" at={K.title} vol={0.8} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.title} vol={0.9} />
      <Cue src="soundeffect/impacts/cinematic-whoosh-deep-impact.mp3" at={K.title} vol={0.45} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={K.title + 0.03} vol={0.3} />
      <Cue src="soundeffect/human/boli-tune.wav" at={K.s1 - 0.3} until={tl.seg('s2p5-s1').end + 0.5} vol={0.15} fadeIn={0.4} fadeOut={0.5} />
      {[K.jerk + 0.3, K.jerk + 1.1].map((j) => <Cue key={`jk${j}`} src="soundeffect/foley/thread-pull.wav" at={j - 0.1} vol={0.55} />)}
      {[K.jerk + 0.3, K.jerk + 1.1].map((j) => <Cue key={`jb${j}`} src="soundeffect/impacts/sub-boom.wav" at={j} vol={0.4} />)}
      <Cue src="soundeffect/foley/ghunghroo-chhan.wav" at={K.fifth} vol={0.85} />
      <Cue src="soundeffect/foley/neck-creak.wav" at={K.stripes - 0.2} vol={0.6} />

      {/* Kesar Bai: on the stairs, crying; "खच!"; the shriek; she goes to wood. */}
      <Cue src="soundeffect/foley/walking-on-stones.mp3" at={K.kesar} until={K.kesar + 2.5} vol={0.25} fadeOut={0.5} />
      {[0.6, 2.0, 3.6].map((d) => <Cue key={`kf${d}`} src="soundeffect/foley/thread-pull.wav" at={K.kesar + d} vol={0.3} />)}
      <Cue bed src="sound/drones/creepy-organ-drone.mp3" at={K.kesar} until={K.fight} vol={0.18} fadeIn={1.5} fadeOut={0.5} />
      <Cue src="soundeffect/foley/scissors-snip.wav" at={K.scream - 0.24} vol={1} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.scream} vol={0.6} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={K.scream} until={K.scream + 0.4} vol={0.35} />
      <Cue src="soundeffect/foley/puppets-karak.wav" at={K.wooden} until={K.wooden + 1.2} vol={0.8} fadeOut={0.3} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.wooden} vol={0.6} />

      {/* The whole haveli dancing; Munia's cut; her scream. */}
      <Cue src="soundeffect/foley/ghunghroo-storm.wav" at={K.fight} vol={0.75} />
      <Cue src="soundeffect/foley/ghunghroo-storm.wav" at={K.fight + 4.2} vol={0.55} />
      <Cue src="soundeffect/human/boli-tune.wav" at={K.fight} until={K.grab} vol={0.3} loop fadeOut={0.3} />
      <Cue src="sound/drones/low-drone-loop.wav" at={K.fight} until={K.rain} loop volAt={(t) => interpolate(t, [K.fight, K.jump, K.rain], [0.5, 0.6, 0.4], clamp)} />
      <Cue src="soundeffect/foley/ghunghroo-chhan-2.wav" at={K.sixth} vol={0.9} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.sixth} vol={0.5} />
      <Cue src="soundeffect/foley/creaky-wood.mp3" at={K.climb + 0.3} vol={0.4} />
      <Cue src="soundeffect/foley/scissors-snip.wav" at={K.aah - 0.24} vol={1} />
      <Cue src="soundeffect/foley/wood-tak.wav" at={K.aah + 0.05} vol={1} />
      <Cue src="soundeffect/foley/neck-creak.wav" at={K.aah + 0.1} vol={0.6} />

      {/* He grabs the whistle. ⚡ The face. "कड़ाक!" — the boli dies. */}
      <Cue src="soundeffect/human/strong-breathing.mp3" at={K.grab} until={K.jump} vol={0.5} />
      <Cue src="soundeffect/risers/horror-swish.mp3" at={K.grab + 0.1} vol={0.5} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.jump} vol={1} />
      <Cue src="soundeffect/impacts/door-bang.wav" at={K.jump} vol={1} />
      <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={K.jump} vol={0.9} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.jump} vol={0.8} />
      <Cue src="soundeffect/foley/puppets-karak.wav" at={K.jump} until={K.jump + 0.8} vol={0.7} fadeOut={0.1} />
      <Cue src="story2/voiceover/part5/fx/s2p5-scream.wav" at={K.jump + 0.02} vol={0.75} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={K.jump + 0.02} until={K.jump + 0.4} vol={0.45} />
      <Cue src="soundeffect/foley/bone-snap.wav" at={K.broken} vol={1} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.broken} vol={0.8} />
      <Cue src="soundeffect/foley/tape-stop.wav" at={K.broken + 0.1} vol={0.55} />

      {/* Thread-rain, puppets falling, then silence; Munia free. */}
      <Cue src="soundeffect/foley/thread-rain.wav" at={K.rain + 0.2} vol={0.7} />
      <Cue src="soundeffect/foley/wood-dominoes.mp3" at={K.rain + 1.2} vol={0.8} />
      <Cue src="soundeffect/foley/wood-dominoes.mp3" at={K.rain + 2.4} vol={0.6} />
      <Cue src="soundeffect/foley/puppets-karak.wav" at={K.rain + 1.6} until={K.rain + 3.2} vol={0.5} fadeOut={0.5} />
      <Cue src="soundeffect/foley/temple-bell.wav" at={K.free + 1.0} vol={0.2} />
      <Cue src="soundeffect/foley/thread-pull.wav" at={K.crawl + 0.6} vol={0.5} />
      <Cue src="soundeffect/foley/thread-pull.wav" at={K.crawl + 2.4} vol={0.5} />
      <Cue src="soundeffect/foley/neck-creak.wav" at={K.twitch} vol={0.6} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.crawl} until={K.after} vol={0.35} loop fadeIn={1} />
      <Cue src="soundeffect/foley/wood-tak.wav" at={K.pick + 0.6} vol={0.5} />
      <Cue src="soundeffect/risers/rumbling-swell.mp3" at={K.pick + 0.4} vol={0.35} />
      <Cue src="soundeffect/foley/ghunghroo-chhan.wav" at={K.seventh + 0.4} vol={0.95} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.seventh + 0.4} vol={0.6} />
      <Cue src="soundeffect/foley/thread-pull.wav" at={K.inHand} vol={0.4} />

      {/* After: the quiet haveli; his hands; the carving; the eyes. */}
      <Cue bed src="sound/ambience/night-crickets-loop.mp3" at={K.keeper} until={K.scare} vol={0.25} fadeIn={1} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.after} until={K.scare} loop
        volAt={(t) => interpolate(t, [K.after, K.carve, K.final], [0.15, 0.3, 0.5], clamp)} />
      <Cue src="soundeffect/foley/clock-tick-tock.mp3" at={K.keeper + 1.5} until={K.tired} vol={0.25} />
      <Cue src="soundeffect/foley/wood-carve.wav" at={K.carve + 0.2} vol={0.55} />
      <Cue src="soundeffect/foley/wood-carve.wav" at={K.carve + 3.4} vol={0.45} />
      <Cue src="soundeffect/human/single-heartbeat.mp3" at={K.eyesOpen} vol={0.7} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={K.eyesOpen} vol={0.4} />
      <Cue src="sound/ambience/ghunghroo-dance-above.wav" at={K.final} until={K.scare - 0.45} vol={0.35} fadeIn={0.8} fadeOut={0.1} loop />

      {/* ⚡ The last scare, then black. */}
      <Cue src="soundeffect/foley/puppets-karak.wav" at={K.scare} until={K.black} vol={1} fadeOut={0.05} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.scare} until={K.black} vol={1} fadeOut={0.05} />
      <Cue src="soundeffect/impacts/door-bang.wav" at={K.scare} until={K.black} vol={0.8} fadeOut={0.05} />
      <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={K.scare + 0.3} until={K.black} vol={0.7} fadeOut={0.05} />
      <Cue src="soundeffect/foley/ghunghroo-chhan.wav" at={K.scare + 0.02} vol={0.9} />
      <Cue src="soundeffect/human/boli-giggle.wav" at={K.scare + 0.3} until={K.black} vol={0.7} fadeOut={0.05} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={K.scare} until={K.black} vol={0.5} fadeOut={0.05} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.black} vol={0.8} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.endCard + 0.5} until={END} vol={0.12} fadeIn={1.5} fadeOut={1} loop />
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
  <div style={{ position: 'absolute', top: 120, right: 60, opacity: op, fontFamily: FONT.caption, fontWeight: 800, fontSize: 64, color: n === 7 ? RED : '#EBD3A4', textShadow: OUTLINE }}>🔔 {n}/7</div>
);

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const frame = useCurrentFrame();
  const els: React.ReactNode[] = [];
  const win = (a: number, b: number, f = 0.2) => interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);

  const hookOut = interpolate(t, [K.title - 0.25, K.title], [1, 0], clamp);
  if (hookOut > 0) {
    els.push(
      <div key="hook" style={{ ...text(92), top: 260, opacity: hookOut }}>
        आख़िरी भाग।<br />
        <span style={{ color: RED, textShadow: `0 0 30px rgba(224,36,46,0.7), ${OUTLINE}` }}>आज डोर कटेगी… या मैं।</span>
      </div>,
      <div key="hp" style={{ ...text(38, '#e8d8c8'), top: 1720, opacity: 0.8 * hookOut, fontWeight: 400 }}>🎧 हेडफ़ोन लगाकर सुनें</div>,
    );
  }
  if (t >= K.title && t < K.recap) {
    const op = interpolate(t, [K.title, K.title + 0.12, K.recap - 0.3, K.recap], [0, 1, 1, 0], clamp);
    const g = t - K.title < 0.35 ? (random(`tg${frame}`) - 0.5) * 30 : 0;
    els.push(
      <AbsoluteFill key="title" style={{ background: '#000', opacity: op }}>
        <div style={{ ...text(190, '#f3efe6', FONT.title), top: 690, fontWeight: 400, textShadow: `${g}px 0 0 rgba(224,36,46,0.9), ${-g}px 0 0 rgba(60,200,255,0.6), 0 0 40px rgba(179,18,27,0.8)` }}>कठपुतली</div>
        <div style={{ ...text(52, '#c9c2b5'), top: 950, fontWeight: 400, letterSpacing: 4 }}>भाग 5/5 · सूत्रधार</div>
      </AbsoluteFill>,
    );
  }
  if (t >= K.recap && t < K.whistle) {
    els.push(<div key="pichhle" style={{ ...text(40, '#cfc8bb'), top: 240, fontWeight: 400, letterSpacing: 2, opacity: 0.85 }}>पिछले भाग में…</div>, <Badge key="b4" n={4} op={1} />);
  }
  if (t >= K.fifth - 0.1 && t < K.kesar) els.push(<Badge key="b5" n={5} op={win(K.fifth - 0.1, K.kesar)} />);
  if (t >= K.fall + 1 && t < K.fight) {
    els.push(
      <div key="r7" style={{ position: 'absolute', top: 190, left: 0, width: 1080, opacity: win(K.fall + 1, K.fight) }}>
        <div style={{ ...text(110, RED, FONT.title), position: 'relative', left: 60, fontWeight: 400, textShadow: `0 0 30px rgba(224,36,46,0.6), ${OUTLINE}` }}>नियम 7</div>
        <div style={{ ...text(52), position: 'relative', left: 60 }}>डोर टूटती नहीं…<br />सिर्फ़ हाथ बदलते हैं।</div>
      </div>,
    );
  }
  if (t >= K.sixth - 0.1 && t < K.climb + 1) els.push(<Badge key="b6" n={6} op={win(K.sixth - 0.1, K.climb + 1)} />);
  if (t >= K.seventh + 0.3 && t < K.after) els.push(<Badge key="b7" n={7} op={win(K.seventh + 0.3, K.after)} />);

  if (t >= K.endCard) {
    const a = (d: number, len = 0.6) => interpolate(t, [K.endCard + d, K.endCard + d + len], [0, 1], clamp);
    const pulse = 1 + Math.sin(t * 5) * 0.03;
    els.push(
      <div key="end" style={{ ...text(170, '#f3efe6', FONT.title), top: 470, fontWeight: 400, opacity: a(0.5, 1.2), textShadow: `0 0 40px rgba(179,18,27,0.8), ${OUTLINE}` }}>कठपुतली</div>,
      <div key="samapt" style={{ ...text(70, RED), top: 690, opacity: a(1.5, 0.8), letterSpacing: 8 }}>— समाप्त —</div>,
      <div key="follow" style={{ position: 'absolute', top: 880, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(2.6) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 62, color: '#fff', padding: '12px 48px', border: `4px solid ${RED}`, borderRadius: 18, background: 'rgba(179,18,27,0.28)', transform: `scale(${pulse})`, textShadow: OUTLINE }}>
          FOLLOW करो — अगली कहानी जल्द
        </div>
      </div>,
      <div key="cm" style={{ ...text(46, '#EBD3A4'), top: 1340, opacity: a(3.4) }}>कमेंट करो —<br />पूरी सीरीज़ का सबसे डरावना पल कौन सा था?</div>,
    );
  }

  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}</AbsoluteFill>;
};

// ---------- Composition ----------

export const S2Part5: React.FC = () => {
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
      <ColorFlash t={t} at={K.scream} peak={0.4} dur={0.3} />
      <ColorFlash t={t} at={K.jump} peak={0.55} dur={0.35} />
      <ColorFlash t={t} at={K.broken} color="#ffffff" peak={0.4} dur={0.3} />
      <ColorFlash t={t} at={K.seventh + 0.4} color="#ffd28a" peak={0.2} dur={0.4} />
      <ColorFlash t={t} at={K.scare} peak={0.6} dur={0.35} />
      <Overlays t={t} />
      <Captions t={t} tl={tl} hidden={[]} top={shot.captionTop} />
      <SoundDesign />
    </AbsoluteFill>
  );
};
