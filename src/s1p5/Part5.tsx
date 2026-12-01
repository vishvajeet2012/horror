import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S1P5.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { ReelBrand, ReelSocials } from '../lib/socials';
import {
  CryShot, EndingShot, FinalShot, finalScareAt, ghostAt, HookShot, JumpShot, LaughShot, MaaCryShot, MorningShot, NameShot,
  NamesShot, RealizeShot, RecapShot, RunShot, ShoutShot, ThirdShot, TruthShot, VoiceShot, type ShotProps,
} from './shots';

const tl = makeTimeline(tlData as TimelineData);

const T = {
  hookEnd: tl.seg('p5-hook').end,
  title: tl.seg('p5-hook').end + 0.25,
  recap: tl.seg('p5-recap').start,
  recapEnd: tl.seg('p5-recap').end,
  run: tl.scene('run').start,
  third: tl.seg('p5-third').start,
  realName: tl.word('p5-third', '████'),
  thirdEnd: tl.seg('p5-third').end,
  kamla: tl.word('p5-name-1', 'कमला'),
  shouts: ['p5-kamla-1', 'p5-kamla-2', 'p5-kamla-3'].map((id) => tl.seg(id).start),
  cry: tl.seg('p5-cry-a').start,
  laugh: tl.seg('p5-laugh-a').start,
  truth: tl.seg('p5-tape-truth').start,
  truthEnd: tl.seg('p5-tape-truth').end,
  realize: tl.scene('realize').start,
  thanks: tl.seg('p5-thanks').start,
  ghost: ghostAt(tl),
  morning: tl.seg('p5-morning-1').start - 0.9,
  ending: tl.scene('ending').start,
  voice: tl.scene('voice').start,
  finalLaugh: tl.seg('p5-final-laugh').start,
  whisper: tl.seg('p5-final-whisper').start,
  whisperEnd: tl.seg('p5-final-whisper').end,
  scare: finalScareAt(tl),
  end: tl.duration,
};
const CTA = T.scare + 1.3;

const TOP = 300, LOW = 1480;
const SHOTS: { scenes: string[]; C: React.FC<ShotProps>; fadeIn?: number; fadeOut?: number; captionTop?: number; from?: number; to?: number }[] = [
  { scenes: ['hook'], C: HookShot, fadeIn: 0, captionTop: TOP },
  { scenes: ['recap'], C: RecapShot, fadeIn: 0, captionTop: LOW },
  { scenes: ['run'], C: RunShot, captionTop: LOW },
  { scenes: ['third'], C: ThirdShot, fadeIn: 0, captionTop: LOW },
  { scenes: ['name'], C: NameShot, fadeIn: 0.15, captionTop: TOP },
  { scenes: ['shout'], C: ShoutShot, fadeIn: 0, captionTop: LOW },
  { scenes: ['cry'], C: CryShot, captionTop: LOW },
  { scenes: ['laugh'], C: LaughShot, fadeIn: 0, captionTop: LOW },
  { scenes: ['truth'], C: TruthShot, captionTop: LOW },
  { scenes: ['realize'], C: RealizeShot, captionTop: LOW },
  { scenes: ['jump'], C: JumpShot, fadeIn: 0, fadeOut: 0, captionTop: LOW, to: T.morning },
  { scenes: ['morning'], C: MorningShot, fadeIn: 0.8, from: T.morning, captionTop: TOP },
  { scenes: ['maaCry'], C: MaaCryShot, captionTop: LOW },
  { scenes: ['names'], C: NamesShot, captionTop: TOP },
  { scenes: ['ending'], C: EndingShot, captionTop: TOP },
  { scenes: ['voice'], C: VoiceShot, fadeIn: 0.15, fadeOut: 0, captionTop: LOW },
  { scenes: ['final'], C: FinalShot, fadeIn: 0, fadeOut: 0, to: CTA },
  { scenes: ['cta'], C: () => <AbsoluteFill style={{ background: '#000' }} />, fadeIn: 0, from: CTA },
];
const RANGES = SHOTS.map((s) => ({
  ...s,
  start: s.from ?? tl.scene(s.scenes[0]).start,
  end: s.to ?? tl.scene(s.scenes[s.scenes.length - 1]).end,
}));

// ---------- Sound ----------

const duck = (t: number) => {
  let d = 1;
  for (const s of tl.segments) d = Math.min(d, interpolate(t, [s.start - 0.15, s.start, s.end, s.end + 0.3], [1, 0.45, 0.45, 1], clamp));
  return d;
};
// Silences that make the scares land: after the third "Kamla", before "shukriya", after both jumps.
const hush = (t: number) =>
  Math.min(
    interpolate(t, [T.shouts[2] + 0.2, T.shouts[2] + 0.5, T.cry, T.cry + 0.8], [1, 0.05, 0.05, 1], clamp),
    interpolate(t, [T.thanks - 2.0, T.thanks - 1.6, T.morning, T.morning + 1.2], [1, 0.03, 0.03, 1], clamp),
    interpolate(t, [T.scare - 0.2, T.scare, CTA + 0.5, CTA + 2.0], [1, 0.03, 0.03, 1], clamp),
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

// The real name is never heard: the voice dips under a burst of static on that word.
const voiceVolume = (id: string, t: number) => {
  if (id === 'p5-third') return t >= T.realName - 0.05 ? 0.12 : 1;
  if (id === 'p5-loop') return 0.6;
  return 1;
};

const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {tl.segments.map((s) => {
        // The whisper chorus stops dead just before the final scare, so the scare lands in silence.
        const frames = s.id.startsWith('p5-final-whisper') ? Math.ceil((T.scare - 0.3 - s.start) * fps) : Math.ceil(s.fileDuration * fps) + 3;
        return (
          <Sequence key={s.id} from={Math.round(s.start * fps)} durationInFrames={frames} layout="none" name={s.id}>
            <Html5Audio src={staticFile(s.file)} volume={(f) => voiceVolume(s.id, s.start + f / fps)} />
          </Sequence>
        );
      })}

      {/* Beds */}
      <Cue bed src="sound/ambience/terror-night-ambiance.mp3" at={0} until={T.truth} vol={0.2} fadeIn={0.5} fadeOut={0.5} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={0} until={T.morning} loop
        volAt={(t) => interpolate(t, [0, T.third, T.laugh, T.thanks], [0.25, 0.4, 0.55, 0.3], clamp)} />
      <Cue src="soundeffect/foley/dogs-howling-chorus.mp3" at={T.run} until={T.third - 0.4} vol={0.28} fadeIn={0.5} fadeOut={0.5} />
      <Cue src="soundeffect/foley/walking-on-stones.mp3" at={T.run} until={tl.word('p5-run-1', 'काले') - 0.2} vol={0.5} fadeOut={0.2} />
      <Cue src="soundeffect/human/strong-breathing.mp3" at={T.run + 0.2} vol={0.35} />
      <Cue bed src="sound/drones/creepy-organ-drone.mp3" at={T.cry} until={T.truth} vol={0.2} fadeIn={1.5} fadeOut={0.4} />
      <Cue src="soundeffect/glitch/tape-hiss.wav" at={T.truth - 0.5} until={T.truthEnd + 0.3} vol={0.12} loop />
      <Cue src="soundeffect/human/fast-heartbeat.mp3" at={T.realize} until={T.thanks - 1.8} vol={0.35} fadeOut={0.3} loop />
      <Cue bed src="sound/ambience/scary-wind.mp3" at={T.morning} until={T.ending} vol={0.18} fadeIn={1.5} fadeOut={1} />
      <Cue bed src="sound/ambience/crickets-night-nature.mp3" at={T.ending} until={T.voice} vol={0.2} fadeIn={1} fadeOut={0.5} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={T.ending} until={T.scare} loop
        volAt={(t) => interpolate(t, [T.ending, T.voice, T.finalLaugh, T.scare], [0.2, 0.3, 0.55, 0.6], clamp)} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={CTA + 1} until={T.end} vol={0.1} fadeIn={1.5} fadeOut={1} loop />

      {/* Hook / title / recap */}
      <Cue src="soundeffect/impacts/sub-boom.wav" at={T.title} vol={0.8} />
      <Cue src="soundeffect/impacts/cinematic-whoosh-deep-impact.mp3" at={T.title} vol={0.45} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={T.title + 0.03} vol={0.25} />
      <Cue src="soundeffect/foley/well-drip.wav" at={T.recap + 0.3} vol={0.4} />
      <Cue src="soundeffect/glitch/short-impact-static.mp3" at={T.recapEnd + 0.1} vol={0.35} />
      <Cue src="soundeffect/foley/water-splash.mp3" at={tl.word('p5-run-1', 'चुन्नी') - 0.2} vol={0.25} />

      {/* The real name, buried */}
      <Cue src="soundeffect/glitch/signal-interference.mp3" at={T.realName - 0.05} vol={0.9} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={T.realName} vol={0.7} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={T.realName} vol={0.6} />
      <Cue src="soundeffect/human/tinnitus-ring.wav" at={T.thirdEnd + 0.2} vol={0.08} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={T.kamla} vol={0.5} />

      {/* Kamla x3 */}
      {T.shouts.map((s, i) => <Cue key={s} src="soundeffect/impacts/sub-boom.wav" at={s} vol={0.35 + i * 0.1} />)}
      <Cue src="soundeffect/foley/deep-water-bubbles.mp3" at={T.shouts[1] + 0.6} vol={0.35} />

      {/* Crying → laughter */}
      <Cue src="soundeffect/risers/terror-sweep.mp3" at={T.laugh - 0.6} vol={0.45} />
      <Cue src="soundeffect/foley/cassette-player.mp3" at={T.truth - 0.9} vol={0.55} />
      <Cue src="soundeffect/foley/tape-stop.wav" at={T.truthEnd + 0.1} vol={0.55} />

      {/* ⚡ Kamla rises */}
      <Cue src="soundeffect/impacts/door-bang.wav" at={T.ghost} vol={1} />
      <Cue src="soundeffect/human/monster-scream.mp3" at={T.ghost} vol={0.5} />
      <Cue src="soundeffect/human/creature-scream.mp3" at={T.ghost + 0.04} vol={0.35} />
      <Cue src="soundeffect/foley/water-splash.mp3" at={T.ghost} vol={1} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={T.ghost} vol={0.8} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={T.ghost + 0.05} vol={0.5} />

      {/* Morning / ending */}
      <Cue src="soundeffect/foley/crow-caw.mp3" at={T.morning + 1.5} vol={0.25} />
      <Cue src="soundeffect/foley/raven-call.mp3" at={T.morning + 4.5} vol={0.18} />
      <Cue src="soundeffect/human/tinnitus-ring.wav" at={T.finalLaugh + 1.2} vol={0.08} />

      {/* ⚡ final scare */}
      <Cue src="soundeffect/risers/reverse-riser.wav" at={T.scare - 4} until={T.scare} vol={0.4} />
      <Cue src="soundeffect/impacts/door-bang.wav" at={T.scare} vol={1} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={T.scare} vol={1} />
      <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={T.scare} vol={0.9} />
      <Cue src="soundeffect/human/monster-scream.mp3" at={T.scare} until={T.scare + 0.75} vol={0.7} fadeOut={0.1} />
      <Cue src="soundeffect/human/creature-scream.mp3" at={T.scare + 0.03} until={T.scare + 0.75} vol={0.5} fadeOut={0.1} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={T.scare + 0.68} vol={0.45} />
    </>
  );
};

// ---------- On-screen text ----------

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 28px rgba(0,0,0,0.95)';
const text = (size: number, color = '#F4F4F4', font = FONT.caption): React.CSSProperties => ({
  position: 'absolute', left: 60, width: 960, textAlign: 'center', fontFamily: font, fontWeight: 800,
  fontSize: size, lineHeight: 1.25, color, textShadow: OUTLINE,
});

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const frame = useCurrentFrame();
  const els: React.ReactNode[] = [];

  const hookOut = interpolate(t, [T.hookEnd + 0.05, T.hookEnd + 0.25], [1, 0], clamp);
  if (hookOut > 0) {
    els.push(
      <div key="hp" style={{ ...text(38, '#bfc6d6'), top: 1700, opacity: 0.8 * hookOut, fontWeight: 400 }}>🎧 हेडफ़ोन लगाकर सुनें</div>,
      <div key="hook" style={{ ...text(96), top: 1150, opacity: hookOut }}>
        आख़िरी भाग।<br />
        <span style={{ color: '#E0242E', textShadow: `0 0 30px rgba(224,36,46,0.7), ${OUTLINE}` }}>आज ये कहानी ख़त्म होगी।</span>
      </div>,
    );
  }

  if (t >= T.title && t < T.recap - 0.1) {
    const tOut = T.recap - 0.1;
    const op = interpolate(t, [T.title, T.title + 0.15, tOut - 0.35, tOut], [0, 1, 1, 0], clamp);
    const g = t - T.title < 0.35 ? (random(`tg${frame}`) - 0.5) * 30 : 0;
    els.push(
      <AbsoluteFill key="title" style={{ background: '#000', opacity: op }}>
        <div style={{ ...text(170, '#f3efe6', FONT.title), top: 700, fontWeight: 400, textShadow: `${g}px 0 0 rgba(224,36,46,0.9), ${-g}px 0 0 rgba(60,200,255,0.6), 0 0 40px rgba(179,18,27,0.8)` }}>जवाब मत देना</div>
        <div style={{ ...text(52, '#c9c2b5'), top: 940, fontWeight: 400, letterSpacing: 4 }}>PART 5</div>
      </AbsoluteFill>,
    );
  }

  if (t >= T.recap - 0.1 && t < T.recapEnd + 0.3) {
    els.push(<div key="pichhle" style={{ ...text(40, '#cfc8bb'), top: 210, fontWeight: 400, letterSpacing: 2, opacity: 0.85 }}>पिछले भाग में…</div>);
  }

  T.shouts.forEach((s, i) => {
    if (t < s - 0.05 || t > s + 2.0) return;
    const op = interpolate(t, [s - 0.05, s + 0.08, s + 1.5, s + 2.0], [0, 1, 1, 0], clamp);
    els.push(
      <div key={`sh${i}`} style={{ position: 'absolute', top: 260, width: 1080, textAlign: 'center', opacity: op }}>
        <div style={{ fontFamily: FONT.title, fontSize: 300, lineHeight: 1, color: 'rgba(255,255,255,0.16)' }}>{i + 1}</div>
      </div>,
    );
  });

  if (t >= T.whisper && t < T.scare) {
    const op = interpolate(t, [T.whisper, T.whisper + 0.4], [0, 1], clamp) * (0.85 + random(`wf${frame}`) * 0.15);
    els.push(
      <div key="last" style={{ ...text(84, '#E0242E'), top: 760, opacity: op, textShadow: `0 0 34px rgba(224,36,46,0.75), ${OUTLINE}` }}>
        अगर आज रात कोई<br />आपका नाम पुकारे…<br />
        <span style={{ fontSize: 110 }}>तो जवाब मत देना।</span>
      </div>,
    );
  }

  if (t >= CTA) {
    const a = (d: number, len = 0.6) => interpolate(t, [CTA + d, CTA + d + len], [0, 1], clamp);
    const pulse = 1 + Math.sin(t * 5) * 0.03;
    els.push(
      <div key="end" style={{ ...text(150, '#f3efe6', FONT.title), top: 470, fontWeight: 400, opacity: a(0.6, 1.2), textShadow: `0 0 40px rgba(179,18,27,0.8), ${OUTLINE}` }}>जवाब मत देना</div>,
      <div key="samapt" style={{ ...text(70, '#E0242E'), top: 680, opacity: a(1.6, 0.8), letterSpacing: 8 }}>— समाप्त —</div>,
      <div key="follow" style={{ position: 'absolute', top: 870, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(2.8) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 64, color: '#fff', padding: '12px 48px', border: '4px solid #E0242E', borderRadius: 18, background: 'rgba(179,18,27,0.28)', transform: `scale(${pulse})`, textShadow: OUTLINE }}>
          FOLLOW करो — अगली कहानी जल्द
        </div>
      </div>,
      <ReelSocials key="so" top={1015} opacity={a(3.0)} />,
      <div key="cm" style={{ ...text(46, '#EBD3A4'), top: 1210, opacity: a(3.4) }}>कमेंट करो —<br />पूरी सीरीज़ का सबसे डरावना पल कौन सा था?</div>,
    );
  }

  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<ReelBrand /></AbsoluteFill>;
};

// ---------- Composition ----------

export const Part5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const shot = RANGES.find((s) => t >= s.start && t < s.end) ?? RANGES[RANGES.length - 1];
  const fi = shot.fadeIn ?? 0.35, fo = shot.fadeOut ?? 0.25;
  const opacity = Math.min(
    fi > 0 ? interpolate(t, [shot.start, shot.start + fi], [0, 1], clamp) : 1,
    fo > 0 ? interpolate(t, [shot.end - fo, shot.end], [1, 0], clamp) : 1,
  );
  const C = shot.C;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill style={{ opacity }}>
        <Flicker amount={0.05}><C t={t} tl={tl} start={shot.start} end={shot.end} /></Flicker>
      </AbsoluteFill>
      <Vignette />
      <Grain />
      <ColorFlash t={t} at={T.title} peak={0.35} dur={0.4} />
      <ColorFlash t={t} at={T.realName} peak={0.3} dur={0.4} />
      {T.shouts.map((s) => <ColorFlash key={s} t={t} at={s} color="#ffffff" peak={0.12} dur={0.2} />)}
      <ColorFlash t={t} at={T.scare + 0.62} peak={0.6} dur={0.3} />
      <Overlays t={t} />
      <Captions t={t} tl={tl} hidden={['p5-final-whisper']} top={shot.captionTop} />
      <SoundDesign />
    </AbsoluteFill>
  );
};
