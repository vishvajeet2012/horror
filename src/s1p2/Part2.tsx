import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S1P2.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { CtaShot } from '../s1p1/shots';
import {
  BangShot, bangTimes, CassetteShot, CliffMaaShot, CornerEyesShot, CornerShot, FootprintsShot, HookShot, knockTimes,
  MaaDoorShot, MorningMaaShot, Night2Shot, RecapEyesShot, RecapShot, tapeStopAt, TulsiShot, type ShotProps,
} from './shots';

const tl = makeTimeline(tlData as TimelineData);

const T = {
  hookEnd: tl.seg('p2-hook-line').end,
  title: tl.seg('p2-hook-line').end + 0.25,
  recap: tl.seg('p2-recap-1').start,
  recapEnd: tl.seg('p2-recap-4').end,
  corner: tl.scene('corner').start,
  shut: tl.word('p2-corner-3', 'कुंडी') + 0.3,
  lieDown: tl.seg('p2-corner-4').start + 1.2,
  morning: tl.scene('morningMaa').start,
  footprints: tl.scene('footprints').start,
  tulsi: tl.scene('tulsi').start,
  cassette: tl.scene('cassette').start,
  play: tl.seg('p2-cas-nani-1').start - 0.9,
  rule: tl.word('p2-cas-nani-3', 'तीन'),
  tapeStop: tapeStopAt(tl),
  cas2: tl.seg('p2-cas-2').start,
  night2: tl.scene('night2').start,
  hush: tl.word('p2-raat-2', 'चुप'),
  dogs: tl.word('p2-raat-2', 'कुत्ते'),
  call1: tl.seg('p2-call1').start,
  call2: tl.seg('p2-call2').start,
  maaWake: tl.seg('p2-maa-wake').start,
  call3: tl.seg('p2-call3').start,
  shout: tl.seg('p2-cliff-shout').start,
  giggle: tl.seg('p2-giggle').start,
  cut: tl.scene('cta').start,
  end: tl.duration,
};
const KNOCKS = knockTimes(tl);
const BANGS = bangTimes(tl);

const LOW = 1480;
const SHOTS: { scenes: string[]; C: React.FC<ShotProps>; fadeIn?: number; fadeOut?: number; captionTop?: number }[] = [
  { scenes: ['hook'], C: HookShot, fadeIn: 0 },
  { scenes: ['recap'], C: RecapShot, fadeOut: 0 },
  { scenes: ['recapEyes'], C: RecapEyesShot, fadeIn: 0, fadeOut: 0.1, captionTop: LOW },
  { scenes: ['corner'], C: CornerShot },
  { scenes: ['cornerEyes'], C: CornerEyesShot },
  { scenes: ['morningMaa'], C: MorningMaaShot, captionTop: LOW },
  { scenes: ['footprints'], C: FootprintsShot },
  { scenes: ['tulsi'], C: TulsiShot, captionTop: LOW },
  { scenes: ['cassette'], C: CassetteShot, captionTop: LOW },
  { scenes: ['night2'], C: Night2Shot },
  { scenes: ['bang'], C: BangShot, fadeIn: 0 },
  { scenes: ['maaDoor', 'cliff'], C: MaaDoorShot, fadeIn: 0.15, fadeOut: 0 },
  { scenes: ['cliffMaa'], C: CliffMaaShot, fadeIn: 0, fadeOut: 0, captionTop: LOW },
  { scenes: ['cta'], C: CtaShot, fadeIn: 0 },
];
const RANGES = SHOTS.map((s) => ({ ...s, start: tl.scene(s.scenes[0]).start, end: tl.scene(s.scenes[s.scenes.length - 1]).end }));

// ---------- Sound ----------

const duck = (t: number) => {
  let d = 1;
  for (const s of tl.segments) d = Math.min(d, interpolate(t, [s.start - 0.15, s.start, s.end, s.end + 0.3], [1, 0.45, 0.45, 1], clamp));
  return d;
};
// Silence before each scare: before the first call, and right before the blows on the door.
const hush = (t: number) =>
  Math.min(
    interpolate(t, [T.hush + 0.1, T.hush + 0.3, T.call1 - 0.3, T.call1], [1, 0.15, 0.15, 1], clamp),
    interpolate(t, [BANGS[0] - 1.6, BANGS[0] - 1.3, BANGS[0], BANGS[0] + 0.2], [1, 0.1, 0.1, 1], clamp),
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

// Crying under Nani on the tape; it outlives the tape, then fades as he starts talking.
const cryVolume = (t: number) => interpolate(t, [T.tapeStop, T.cas2 + 1.2], [0.85, 0], clamp);

const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {tl.segments.map((s) => (
        <Sequence key={s.id} from={Math.round(s.start * fps)} durationInFrames={Math.ceil(s.fileDuration * fps) + 3} layout="none" name={s.id}>
          <Html5Audio src={staticFile(s.file)} volume={s.id.includes('-cry-') ? (f) => cryVolume(s.start + f / fps) : 1} />
        </Sequence>
      ))}

      {/* Beds */}
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={0} until={T.cut} vol={0.14} fadeIn={0.4} loop />
      <Cue bed src="sound/drones/drone-terror-ambience.mp3" at={0.2} until={T.recap} vol={0.26} fadeIn={1.5} fadeOut={0.3} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={T.corner} until={T.morning} vol={0.3} fadeIn={1} fadeOut={1} loop />
      <Cue bed src="sound/ambience/scary-wind.mp3" at={T.morning} until={T.cassette} vol={0.18} fadeIn={1} fadeOut={1} />
      <Cue src="soundeffect/glitch/tape-hiss.wav" at={T.play + 0.4} until={T.tapeStop} vol={0.12} fadeIn={0.2} loop />
      <Cue bed src="sound/drones/suspense-mystery-bass.mp3" at={T.cassette} until={T.night2} vol={0.2} fadeIn={2} fadeOut={1.5} />
      <Cue bed src="sound/ambience/night-crickets-loop.mp3" at={T.night2} until={T.hush + 0.15} vol={0.3} fadeIn={1} loop />
      <Cue src="soundeffect/foley/dogs-howling-chorus.mp3" at={T.dogs} until={T.call1 - 0.5} vol={0.32} fadeIn={0.6} fadeOut={0.4} />
      <Cue
        bed src="sound/drones/low-drone-loop.wav" at={T.night2} until={T.cut} loop
        volAt={(t) => interpolate(t, [T.night2, T.call2, T.shout, T.cut], [0.15, 0.3, 0.5, 0.6], clamp)}
      />
      <Cue bed src="sound/drones/creepy-organ-drone.mp3" at={T.call2} until={T.cut} vol={0.16} fadeIn={2} loop />
      <Cue src="soundeffect/human/fast-heartbeat.mp3" at={T.shout - 1.5} until={T.giggle + 0.2} vol={0.35} fadeIn={0.4} fadeOut={0.3} loop />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={T.cut + 1.0} until={T.end} vol={0.12} fadeIn={1.5} fadeOut={1} loop />

      {/* Hook + title + recap */}
      <Cue src="soundeffect/impacts/sub-boom.wav" at={T.title} vol={0.8} />
      <Cue src="soundeffect/impacts/cinematic-whoosh-deep-impact.mp3" at={T.title} vol={0.45} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={T.title + 0.03} vol={0.25} />
      <Cue src="soundeffect/glitch/static-whoosh.mp3" at={T.recap - 0.3} vol={0.3} />
      <Cue src="soundeffect/glitch/short-impact-static.mp3" at={T.recapEnd + 0.1} vol={0.35} />

      {/* Same night: head against the wall, then he bolts the door */}
      {KNOCKS.map((k, i) => <Cue key={k} src="soundeffect/human/head-knock.wav" at={k} vol={0.75 + (i % 2) * 0.1} />)}
      <Cue src="soundeffect/foley/old-door-lock.mp3" at={T.shut} vol={0.55} />
      <Cue src="soundeffect/foley/wooden-floorboard-creak.mp3" at={T.lieDown} vol={0.5} />
      <Cue src="soundeffect/risers/suspense-swell.mp3" at={tl.seg('p2-corner-trance').start - 0.5} vol={0.25} />

      {/* Morning */}
      <Cue src="soundeffect/foley/crow-caw.mp3" at={T.morning + 0.8} vol={0.25} />
      <Cue src="soundeffect/foley/raven-call.mp3" at={T.footprints + 2.5} vol={0.18} />
      <Cue src="soundeffect/foley/crow-caw.mp3" at={T.tulsi + 0.6} vol={0.3} />
      <Cue src="soundeffect/risers/cinematic-wind-swell.mp3" at={T.tulsi} vol={0.25} />

      {/* Cassette */}
      <Cue src="soundeffect/foley/cassette-player.mp3" at={T.play} vol={0.6} />
      <Cue src="soundeffect/foley/tape-stop.wav" at={T.tapeStop - 0.5} vol={0.6} />

      {/* Night 2 */}
      {/* ⚡ Jumpscare: three blows, each louder than any voice in the reel */}
      {BANGS.map((b) => <Cue key={b} src="soundeffect/impacts/door-bang.wav" at={b} vol={1} />)}
      <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={BANGS[0]} vol={0.8} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={BANGS[2]} vol={0.7} />
      <Cue src="soundeffect/foley/wooden-floorboard-creak.mp3" at={T.maaWake - 0.9} vol={0.6} />
      <Cue src="soundeffect/impacts/glitchy-suspense-hit.mp3" at={T.shout} vol={0.5} />
      <Cue src="soundeffect/human/tinnitus-ring.wav" at={T.shout + 0.4} vol={0.08} />
      <Cue src="soundeffect/risers/reverse-riser.wav" at={T.cut - 4} vol={0.45} />
      <Cue src="soundeffect/impacts/horror-impact.mp3" at={T.cut - 0.05} vol={1} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={T.cut - 0.02} vol={0.7} />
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

  const hookOut = interpolate(t, [T.hookEnd + 0.1, T.hookEnd + 0.35], [1, 0], clamp);
  if (hookOut > 0) {
    els.push(
      <div key="hp" style={{ ...text(38, '#bfc6d6'), top: 190, opacity: interpolate(t, [4, 5], [0.8, 0], clamp) * hookOut, fontWeight: 400 }}>🎧 हेडफ़ोन लगाकर सुनें</div>,
      <div key="hook" style={{ ...text(92), top: 400, opacity: hookOut }}>
        अगर आपकी अपनी आवाज़…<br />
        <span style={{ color: '#E0242E', textShadow: `0 0 30px rgba(224,36,46,0.7), ${OUTLINE}` }}>बाहर से आपकी माँ को पुकारे?</span>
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
        <div style={{ ...text(52, '#c9c2b5'), top: 940, fontWeight: 400, letterSpacing: 4 }}>भाग 2/5 · आधा नियम</div>
      </AbsoluteFill>,
    );
  }

  if (t >= T.recap - 0.1 && t < T.recapEnd + 0.3) {
    els.push(<div key="pichhle" style={{ ...text(40, '#cfc8bb'), top: 210, fontWeight: 400, letterSpacing: 2, opacity: 0.85 }}>पिछले भाग में…</div>);
  }

  if (t >= T.rule && t < T.tapeStop) {
    const op = interpolate(t, [T.rule, T.rule + 0.4, T.tapeStop - 0.4, T.tapeStop], [0, 1, 1, 0], clamp);
    els.push(
      <div key="rule" style={{ ...text(64, '#EBD3A4', FONT.memory), top: 300, opacity: op, fontWeight: 400 }}>
        नियम:<br />तीसरी पुकार का जवाब = <span style={{ color: '#ff5a4f' }}>3 रातें</span>
      </div>,
    );
  }

  if (t >= T.night2 + 0.2 && t < T.night2 + 3.2) {
    const op = interpolate(t, [T.night2 + 0.2, T.night2 + 0.6, T.night2 + 2.6, T.night2 + 3.2], [0, 1, 1, 0], clamp);
    els.push(<div key="night" style={{ ...text(120, '#f3efe6', FONT.title), top: 380, fontWeight: 400, opacity: op, textShadow: `0 0 40px rgba(179,18,27,0.7), ${OUTLINE}` }}>रात 2/3</div>);
  }

  ([['p2-call1', '1', 'पहली पुकार'], ['p2-call2', '2', 'दूसरी पुकार'], ['p2-call3', '3', 'तीसरी पुकार']] as const).forEach(([id, n, label]) => {
    const s = tl.seg(id).start;
    if (t < s - 0.1 || t > s + 2.8) return;
    const op = interpolate(t, [s - 0.1, s + 0.1, s + 2.2, s + 2.8], [0, 1, 1, 0], clamp);
    els.push(
      <div key={id} style={{ position: 'absolute', top: 250, width: 1080, textAlign: 'center', opacity: op }}>
        <div style={{ fontFamily: FONT.title, fontSize: 300, lineHeight: 1, color: 'rgba(255,255,255,0.16)' }}>{n}</div>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 54, color: '#E0242E', textShadow: OUTLINE }}>{label}</div>
      </div>,
    );
  });

  if (t >= T.cut) {
    const a = (d: number, len = 0.5) => interpolate(t, [T.cut + d, T.cut + d + len], [0, 1], clamp);
    const pulse = 1 + Math.sin(t * 5) * 0.03;
    els.push(
      <div key="p3" style={{ ...text(170, '#f3efe6', FONT.title), top: 470, fontWeight: 400, opacity: a(0.9), textShadow: `0 0 40px rgba(179,18,27,0.8), ${OUTLINE}` }}>भाग 3</div>,
      <div key="yahi" style={{ ...text(60, '#cfc8bb'), top: 690, opacity: a(1.3) }}>ठीक यहीं से…</div>,
      <div key="follow" style={{ position: 'absolute', top: 860, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(2.2) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 72, color: '#fff', padding: '14px 56px', border: '4px solid #E0242E', borderRadius: 18, background: 'rgba(179,18,27,0.28)', transform: `scale(${pulse})`, textShadow: OUTLINE }}>
          FOLLOW करो
        </div>
      </div>,
      <div key="cm" style={{ ...text(44, '#EBD3A4'), top: 1330, opacity: a(3.6) }}>कमेंट करो —<br />तुम माँ की जगह होते, तो किसे चुनते?</div>,
    );
  }

  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}</AbsoluteFill>;
};

// ---------- Composition ----------

export const Part2: React.FC = () => {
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
      {BANGS.map((b) => <ColorFlash key={b} t={t} at={b} color="#ffffff" peak={0.28} dur={0.18} />)}
      <ColorFlash t={t} at={T.shout} color="#ffffff" peak={0.15} dur={0.25} />
      <ColorFlash t={t} at={T.giggle} peak={0.4} dur={0.35} />
      <ColorFlash t={t} at={T.cut - 0.25} peak={0.6} dur={0.25} />
      <Overlays t={t} />
      <Captions t={t} tl={tl} hidden={['p2-cta']} top={shot.captionTop} />
      <SoundDesign />
    </AbsoluteFill>
  );
};
