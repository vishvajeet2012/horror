import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S1P3.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { ReelBrand, ReelSocials } from '../lib/socials';
import { CtaShot } from '../s1p1/shots';
import {
  CassetteShot, chewAt, DiyaMemoryShot, DuskMaaShot, DuskShot, HookShot, PalFaceShot, PalShot, RecapShot, scratchAt,
  ScratchShot, WellDownShot, WellNameShot, WellShot, type ShotProps,
} from './shots';

const tl = makeTimeline(tlData as TimelineData);

const T = {
  shout: tl.seg('p3-hook-shout').start,
  title: tl.seg('p3-hook-shout').end + 0.3,
  recap: tl.seg('p3-recap-maa').start,
  recapEnd: tl.seg('p3-recap-giggle').end,
  pal: tl.scene('pal').start,
  scratch: scratchAt(tl),
  laugh: tl.seg('p3-laugh-a').start,
  walk: tl.seg('p3-pal-5').start + 0.3,
  well: tl.scene('well').start,
  whisper: tl.seg('p3-well-whisper').start,
  look: tl.seg('p3-well-4').end - 0.3,
  cassette: tl.scene('cassette').start,
  play: tl.seg('p3-nani-1').start - 0.9,
  chew: chewAt(tl),
  tapeEnd: tl.seg('p3-nani-3').end,
  diyaOut: tl.word('p3-cas-3', 'बुझी'),
  dusk: tl.scene('dusk').start,
  naam: tl.seg('p3-maa-naam').start,
  cry: tl.seg('p3-cry-a').start,
  cryEnd: tl.seg('p3-cry-a').end,
  cut: tl.scene('cta').start,
  end: tl.duration,
};

const TOP = 300, LOW = 1480;
const SHOTS: { scenes: string[]; C: React.FC<ShotProps>; fadeIn?: number; fadeOut?: number; captionTop?: number }[] = [
  { scenes: ['hook'], C: HookShot, fadeIn: 0, fadeOut: 0 },
  { scenes: ['recap'], C: RecapShot, fadeIn: 0, captionTop: LOW },
  { scenes: ['pal'], C: PalShot },
  { scenes: ['palFace'], C: PalFaceShot, captionTop: LOW },
  { scenes: ['scratch'], C: ScratchShot, fadeIn: 0 },
  { scenes: ['well'], C: WellShot, captionTop: TOP },
  { scenes: ['wellName'], C: WellNameShot, captionTop: LOW },
  { scenes: ['wellDown'], C: WellDownShot, captionTop: LOW },
  { scenes: ['cassette'], C: CassetteShot, captionTop: LOW },
  { scenes: ['diyaMemory'], C: DiyaMemoryShot },
  { scenes: ['dusk'], C: DuskShot, captionTop: TOP },
  { scenes: ['duskMaa'], C: DuskMaaShot, fadeOut: 0, captionTop: LOW },
  { scenes: ['cta'], C: CtaShot, fadeIn: 0 },
];
const RANGES = SHOTS.map((s) => ({ ...s, start: tl.scene(s.scenes[0]).start, end: tl.scene(s.scenes[s.scenes.length - 1]).end }));

// ---------- Sound ----------

const duck = (t: number) => {
  let d = 1;
  for (const s of tl.segments) d = Math.min(d, interpolate(t, [s.start - 0.15, s.start, s.end, s.end + 0.3], [1, 0.45, 0.45, 1], clamp));
  return d;
};
// Dead air before each scare: before the nails, and while he stares down the well.
const hush = (t: number) =>
  Math.min(
    interpolate(t, [T.scratch - 1.0, T.scratch - 0.7, T.scratch, T.scratch + 0.3], [1, 0.1, 0.1, 1], clamp),
    interpolate(t, [T.look - 0.2, T.look + 0.3, T.whisper, T.whisper + 0.5], [1, 0.08, 0.08, 1], clamp),
    // the crying in the well stops dead: everything else drops out with it until the cut
    interpolate(t, [T.cryEnd - 0.05, T.cryEnd, T.cut, T.cut + 0.3], [1, 0.03, 0.03, 1], clamp),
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
      {tl.segments.map((s) => {
        // The well crying is cut dead at the end of the sob (no reverb tail): "achanak ruk jaata hai".
        const frames = s.id.startsWith('p3-cry-') ? Math.ceil((T.cryEnd - s.start) * fps) : Math.ceil(s.fileDuration * fps) + 3;
        return (
          <Sequence key={s.id} from={Math.round(s.start * fps)} durationInFrames={frames} layout="none" name={s.id}>
            <Html5Audio src={staticFile(s.file)} volume={1} />
          </Sequence>
        );
      })}

      {/* Beds */}
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={0} until={T.well} vol={0.14} loop />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={0} until={T.well} vol={0.32} fadeIn={0.5} fadeOut={1} loop />
      <Cue src="soundeffect/human/fast-heartbeat.mp3" at={T.pal} until={T.scratch - 0.8} vol={0.25} fadeIn={0.5} fadeOut={0.4} loop />
      <Cue bed src="sound/ambience/scary-wind.mp3" at={T.well} until={T.cassette} vol={0.2} fadeIn={1} fadeOut={1} />
      <Cue bed src="soundeffect/foley/deep-water-bubbles.mp3" at={T.well + 3} until={T.cassette} vol={0.12} loop />
      <Cue src="soundeffect/glitch/tape-hiss.wav" at={T.play + 0.4} until={T.chew + 1.7} vol={0.12} fadeIn={0.2} loop />
      <Cue bed src="sound/drones/suspense-mystery-bass.mp3" at={T.cassette} until={T.dusk} vol={0.2} fadeIn={2} fadeOut={1.5} />
      <Cue bed src="sound/ambience/crickets-night-nature.mp3" at={T.dusk} until={T.cry} vol={0.22} fadeIn={1.5} />
      <Cue
        bed src="sound/drones/low-drone-loop.wav" at={T.dusk} until={T.cut} loop
        volAt={(t) => interpolate(t, [T.dusk, T.naam, T.cut], [0.2, 0.45, 0.6], clamp)}
      />
      <Cue src="soundeffect/human/slow-heartbeat.mp3" at={T.naam - 1.5} until={T.cry} vol={0.5} fadeIn={0.5} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={T.cut + 1.0} until={T.end} vol={0.12} fadeIn={1.5} fadeOut={1} loop />

      {/* Hook / title / recap */}
      <Cue src="soundeffect/impacts/glitchy-suspense-hit.mp3" at={T.shout} vol={0.5} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={T.title} vol={0.8} />
      <Cue src="soundeffect/impacts/cinematic-whoosh-deep-impact.mp3" at={T.title} vol={0.45} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={T.title + 0.03} vol={0.25} />
      <Cue src="soundeffect/glitch/short-impact-static.mp3" at={T.recapEnd + 0.1} vol={0.35} />

      {/* ⚡ Nails on the door, then wet footsteps walking to the well */}
      <Cue src="soundeffect/foley/nail-scratch.wav" at={T.scratch} vol={1} />
      <Cue src="soundeffect/impacts/door-bang.wav" at={T.scratch} vol={0.85} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={T.scratch} vol={0.6} />
      <Cue src="soundeffect/foley/door-creak-wind.mp3" at={T.scratch + 0.6} vol={0.35} />
      <Cue src="soundeffect/foley/footsteps-mud-puddle.mp3" at={T.walk} vol={0.55} />
      <Cue src="soundeffect/foley/footsteps-mud-puddle.mp3" at={T.walk + 2.4} vol={0.3} />
      <Cue src="soundeffect/foley/water-splash.mp3" at={T.walk + 4.4} vol={0.3} />

      {/* Well, morning */}
      <Cue src="soundeffect/foley/crow-caw.mp3" at={T.well + 0.5} vol={0.25} />
      <Cue src="soundeffect/foley/raven-call.mp3" at={T.well + 4.2} vol={0.2} />
      {[0, 2.3, 4.1].map((d) => <Cue key={d} src="soundeffect/foley/well-drip.wav" at={T.look + 0.4 + d} vol={0.6} />)}
      <Cue src="soundeffect/foley/old-door-lock.mp3" at={T.look - 2.4} vol={0.25} />
      {/* ⚡ the whisper in his ear */}
      <Cue src="soundeffect/foley/water-splash.mp3" at={T.whisper + 0.05} vol={1} />
      <Cue src="soundeffect/impacts/horror-impact.mp3" at={T.whisper + 0.02} vol={0.8} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={T.whisper + 0.02} vol={0.6} />
      <Cue src="soundeffect/human/tinnitus-ring.wav" at={T.whisper + 0.4} vol={0.08} />

      {/* Cassette */}
      <Cue src="soundeffect/foley/cassette-player.mp3" at={T.play} vol={0.6} />
      <Cue src="soundeffect/glitch/tape-chew.wav" at={T.chew + 0.5} vol={0.55} />
      <Cue src="soundeffect/foley/tape-stop.wav" at={T.tapeEnd - 0.2} vol={0.6} />
      <Cue src="soundeffect/risers/flame-out-swoosh.mp3" at={T.diyaOut + 0.2} vol={0.5} />

      {/* Dusk, the fresh name, crying from the well */}
      <Cue src="soundeffect/foley/dog-howl-distant.mp3" at={T.dusk + 1} vol={0.12} />
      <Cue src="soundeffect/risers/reverse-riser.wav" at={T.cryEnd - 4} until={T.cryEnd} vol={0.35} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={T.cut - 0.02} vol={0.8} />
      <Cue src="soundeffect/impacts/horror-impact.mp3" at={T.cut - 0.05} vol={0.8} />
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

  const hookOut = interpolate(t, [T.title - 0.2, T.title], [1, 0], clamp);
  if (hookOut > 0) {
    els.push(
      <div key="hp" style={{ ...text(38, '#bfc6d6'), top: 190, opacity: 0.8 * hookOut, fontWeight: 400 }}>🎧 हेडफ़ोन लगाकर सुनें</div>,
      <div key="hook" style={{ ...text(92), top: 400, opacity: hookOut }}>
        दो आवाज़ें… एक जैसी।<br />
        <span style={{ color: '#E0242E', textShadow: `0 0 30px rgba(224,36,46,0.7), ${OUTLINE}` }}>आपकी माँ किसे चुनेगी?</span>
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
        <div style={{ ...text(52, '#c9c2b5'), top: 940, fontWeight: 400, letterSpacing: 4 }}>PART 3</div>
      </AbsoluteFill>,
    );
  }

  if (t >= T.recap - 0.1 && t < T.recapEnd + 0.3) {
    els.push(<div key="pichhle" style={{ ...text(40, '#cfc8bb'), top: 210, fontWeight: 400, letterSpacing: 2, opacity: 0.85 }}>पिछले भाग में…</div>);
  }

  if (t >= T.well + 0.2 && t < T.well + 2.8) {
    const op = interpolate(t, [T.well + 0.2, T.well + 0.6, T.well + 2.2, T.well + 2.8], [0, 1, 1, 0], clamp);
    els.push(<div key="day" style={{ ...text(110, '#f3efe6', FONT.title), top: 560, fontWeight: 400, opacity: op }}>सुबह</div>);
  }

  if (t >= T.cut) {
    const a = (d: number, len = 0.5) => interpolate(t, [T.cut + d, T.cut + d + len], [0, 1], clamp);
    const night = interpolate(t, [T.cut + 0.3, T.cut + 0.6, T.cut + 2.6, T.cut + 3.0], [0, 1, 1, 0], clamp);
    const pulse = 1 + Math.sin(t * 5) * 0.03;
    els.push(
      <div key="night" style={{ ...text(110, '#f3efe6', FONT.title), top: 700, fontWeight: 400, opacity: night, textShadow: `0 0 40px rgba(179,18,27,0.8), ${OUTLINE}` }}>
        रात 3/3<div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 56, color: '#E0242E' }}>आज आख़िरी रात</div>
      </div>,
      <div key="p4" style={{ ...text(150, '#f3efe6'), top: 490, opacity: a(3.1), textShadow: `0 0 40px rgba(179,18,27,0.8), ${OUTLINE}` }}>PART 4</div>,
      <div key="yahi" style={{ ...text(60, '#cfc8bb'), top: 690, opacity: a(3.4) }}>ठीक यहीं से…</div>,
      <div key="follow" style={{ position: 'absolute', top: 860, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(3.8) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 72, color: '#fff', padding: '14px 56px', border: '4px solid #E0242E', borderRadius: 18, background: 'rgba(179,18,27,0.28)', transform: `scale(${pulse})`, textShadow: OUTLINE }}>
          FOLLOW करो
        </div>
      </div>,
      <ReelSocials key="so" top={1015} opacity={a(4.2)} />,
      <div key="cm" style={{ ...text(44, '#EBD3A4'), top: 1210, opacity: a(4.6) }}>कमेंट करो —<br />नानी क्या कहना चाह रही थीं? "उसका नाम कभी… मत…"</div>,
    );
  }

  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<ReelBrand /></AbsoluteFill>;
};

// ---------- Composition ----------

export const Part3: React.FC = () => {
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
      <ColorFlash t={t} at={T.shout} color="#ffffff" peak={0.15} dur={0.25} />
      <ColorFlash t={t} at={T.title} peak={0.35} dur={0.4} />
      <ColorFlash t={t} at={T.scratch} color="#ffffff" peak={0.22} dur={0.2} />
      <ColorFlash t={t} at={T.laugh} peak={0.3} dur={0.35} />
      <ColorFlash t={t} at={T.whisper} color="#ffffff" peak={0.4} dur={0.3} />
      <ColorFlash t={t} at={T.cut - 0.25} peak={0.6} dur={0.25} />
      <Overlays t={t} />
      <Captions t={t} tl={tl} hidden={['p3-cta']} top={shot.captionTop} />
      <SoundDesign />
    </AbsoluteFill>
  );
};
