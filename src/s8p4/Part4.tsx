// नाख़ून मत काटना — PART 4 "सौदा" (HauntedToons, Story 8)
// Frame 0 recap ("ले…") -> Hook ("कोई अपना बाहर जाए… तो पीछे मत जाना") -> PART 4 Title (नाख़ून 11/20) ->
// Nani rules 8 & 9 (20 nails & bargain vs seizure) -> JS1 self-detaching hands slam floor & pull Aaru to open kundi ->
// Low kundi potli & nailed vintage B&W photo (young bandaged Maa + baby Aaru!) -> JS2 upside-down half-face nail grin +
// rapid burst 11..19 snips -> Nani hearth firebrand rescue -> JS3 creeping black streak halfway up lone pink thumb + Maa ("कल।") ->
// Whisper CTA ("आख़िरी भाग…") + Part 5 EndCard -> 0.6s Loop.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S8P4.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { S8DragPhotoHalfFaceThumbScene, S8EndBg, S8RecapScene, S8TensionBeats } from '../lib/s8-scenes';
import {
  S8Brand,
  S8Cue,
  S8EndCard,
  S8HookOverlay,
  s8MakeDuck,
  S8Pill,
  s8Prog,
  S8TitleCard,
  S8VoiceTracks,
  s8WordAt,
} from '../lib/s8-ui';

const typedData = tlData as TimelineData;
export const tl = makeTimeline(typedData);
const s = tl.seg;
const END = tl.duration;
const SEAM = s('s8p4-loop').start - 0.15; // S1P1 standard: frame-0 shot + far "…ग्यारह।" loop voice
// Mix fix (Dec 2026 audio_check: bed only ~4-6 dB under voice, STRICT is 8-16): every non-hit cue x0.55.
const baseDuck = s8MakeDuck(typedData);
const duck = (t: number) => baseDuck(t) * 0.55;

export const K = {
  recap: s('s8p4-recap').start,
  hook: s('s8p4-hook').start,
  hookEnd: s('s8p4-hook').end,
  pop: s8WordAt(tl, 's8p4-hook', 'पीछे', s('s8p4-hook').end - 1.5) - 0.05,
  title: s('s8p4-hook').end + 0.12,
  titleEnd: s('s8p4-kisse').start - 0.2,
  rules: s('s8p4-kisse').start - 0.2,
  haath: s('s8p4-haath').start - 0.2,
  // Nani's rok/sauda warning now echoes (memory fx) while the hands drag him; the slam lands after it
  js1: s('s8p4-nani-sauda').end + 2.0,
  kadi: s('s8p4-kadi').start - 0.2,
  photo: s('s8p4-photo').start - 0.2,
  js2: s('s8p4-photo').end + 3.3,
  rapid: s('s8p4-photo').end + 4.4,
  unnees: s('s8p4-unnees').start,
  aag: s('s8p4-aag').start - 0.2,
  ek: s('s8p4-ek').start - 0.2,
  amavas: s('s8p4-amavas').start - 0.2,
  js3: s('s8p4-kal').start - 0.6,
  black: s('s8p4-kal').end + 1.4,
  cta: s('s8p4-cta').start,
};

export const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t >= SEAM) return <S8RecapScene t={t - SEAM} part={4} />;
  if (t < K.hook) return <S8RecapScene t={t} part={4} />;
  // no cliffhanger image (lone pink thumb) before its time: hook/confrontation over the P4 frame-0 shed, then the cot
  if (t < K.rules) return <S8RecapScene t={t} part={4} />;
  if (t < K.haath) {
    return <S8DragPhotoHalfFaceThumbScene t={t} mode="self-drag" progress={0} />;
  }
  if (t < K.kadi) {
    return <S8DragPhotoHalfFaceThumbScene t={t} mode="self-drag" progress={s8Prog(t, K.haath, K.kadi)} />;
  }
  if (t < K.js2) {
    return <S8DragPhotoHalfFaceThumbScene t={t} mode="low-photo" progress={s8Prog(t, K.photo, K.js2)} />;
  }
  if (t < K.aag) {
    const clipCount = 11 + Math.floor(s8Prog(t, K.rapid, K.unnees) * 8);
    return (
      <S8DragPhotoHalfFaceThumbScene
        t={t}
        mode="halfface-snip"
        progress={s8Prog(t, K.js2, K.rapid)}
        clipCount={clipCount}
      />
    );
  }
  if (t < K.ek) {
    return <S8DragPhotoHalfFaceThumbScene t={t} mode="nani-fire" />;
  }
  if (t < K.black) {
    return (
      <S8DragPhotoHalfFaceThumbScene
        t={t}
        mode="lone-thumb"
        progress={s8Prog(t, K.amavas, K.js3 + 0.9)}
      />
    );
  }
  if (t < K.cta) return <rect width={1080} height={1920} fill="#020204" />;
  return <S8EndBg t={t} />;
};

// Tension beats under the lore lines (Dec 2026 review: lecture stretch, add a scare beat every ~8 s)
const BEATS = [s('s8p4-nani-bees').start + 3.5, s('s8p4-nani-rok').start + 2.2, s('s8p4-nani-sauda').start + 0.4];

export const SoundDesign: React.FC = () => {
  const F = 'soundeffect/foley/';
  const H = 'soundeffect/human/';
  const I = 'soundeffect/impacts/';
  const R = 'soundeffect/risers/';
  const SCARES = [K.js1, K.js2, K.js3];
  const Cue: React.FC<Omit<React.ComponentProps<typeof S8Cue>, 'scares'>> = (p) => <S8Cue {...p} scares={SCARES} />;
  const rapidSnips = Array.from({ length: 8 }, (_, i) => K.rapid + i * 0.82);

  return (
    <>
      <S8VoiceTracks tlData={typedData} />
      {BEATS.map((b) => (
        <Cue key={`tb${b}`} src={`${F}nail-scratch.wav`} at={b + 0.2} vol={0.6} duck={duck} />
      ))}
      <Cue src="sound/ambience/creepy-cavern-ambience.mp3" at={0} until={END} vol={0.14} duck={duck} loop />
      <Cue src="sound/ambience/purgatory-dark-moaning.mp3" at={K.rules} until={K.black} vol={0.1} duck={duck} loop />
      <Cue src="sound/drones/suspense-mystery-bass.mp3" at={K.title} until={K.black} vol={0.12} duck={duck} loop />
      <Cue src="sound/music/piano-horror.mp3" at={K.title} until={K.photo + 0.4} vol={0.36} duck={duck} loop fadeIn={0.4} fadeOut={0.6} />
      <Cue src="sound/music/hanging-score.mp3" at={K.photo} until={K.js2 - 3.2} vol={0.25} duck={duck} loop fadeIn={0.4} fadeOut={0.3} />
      {/* S1P1 standard row 7: ~3s of only room tone + single heartbeats before the half-face */}
      <Cue src={`soundeffect/human/single-heartbeat.mp3`} at={K.js2 - 2.6} vol={0.7} duck={duck} />
      <Cue src={`soundeffect/human/single-heartbeat.mp3`} at={K.js2 - 1.5} vol={0.75} duck={duck} />
      <Cue src={`${F}cursed-music-box.wav`} at={K.photo} until={K.js2 - 2.6} vol={0.4} duck={duck} fadeIn={0.3} fadeOut={0.25} />
      <Cue src="sound/music/dark-shadows.mp3" at={K.js2} until={K.js3 - 2.0} vol={0.21} duck={duck} loop fadeIn={0.5} fadeOut={0.3} />
      <Cue src={`${I}sub-boom.wav`} at={K.title} vol={0.58} duck={duck} />

      {/* JS1: Self-moving hands slam floor & drag body toward door bolt */}
      <Cue src={`${F}earth-thud.wav`} at={K.js1 - 0.08} vol={0.92} duck={duck} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js1} vol={1.0} duck={duck} />
      <Cue src={`${I}sub-boom.wav`} at={K.js1} vol={1.0} duck={duck} />
      <Cue src={`${F}razai-drag.wav`} at={K.js1 + 0.15} until={K.kadi} vol={0.52} duck={duck} loop />
      <Cue src={`${F}nail-scratch.wav`} at={K.js1 + 0.6} until={K.kadi} vol={0.38} duck={duck} />
      <Cue src={`${F}old-door-lock.mp3`} at={K.kadi - 0.4} vol={0.75} duck={duck} />

      {/* Low kundi bells & nailed vintage B&W photo clue */}
      <Cue src={`${F}ghunghroo-chhan-2.wav`} at={K.kadi} vol={0.72} duck={duck} />
      <Cue src={`${I}deep-drum-heartbeat.mp3`} at={K.photo} until={K.js2 - 2.6} vol={0.46} duck={duck} loop />
      <Cue src={`${H}chudail-rona.mp3`} at={K.photo + 2.8} until={K.js2 - 2.6} vol={0.22} duck={duck} fadeOut={0.4} />

      {/* JS2: Upside-down half-face monster scream + rapid 11..19 snips + Nani firebrand */}
      <Cue src={`${R}thriller-impact-swell.mp3`} at={K.js2 - 0.32} until={K.js2 + 0.04} vol={0.76} duck={duck} />
      <Cue src={`${R}terror-transition.mp3`} at={K.js2 - 0.28} until={K.js2 + 0.05} vol={0.65} duck={duck} />
      <Cue src={`${H}monster-scream.mp3`} at={K.js2} until={K.js2 + 1.5} vol={0.9} duck={duck} fadeOut={0.35} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js2} vol={1.0} duck={duck} />
      <Cue src={`${I}suspense-cinematic-impact.mp3`} at={K.js2 + 0.04} vol={0.92} duck={duck} />
      <Cue src={`${I}sub-boom.wav`} at={K.js2} vol={1.0} duck={duck} />
      {rapidSnips.map((st, idx) => (
        <Cue key={idx} src={`${F}scissors-snip.wav`} at={st} vol={0.82 + idx * 0.02} duck={duck} />
      ))}
      <Cue src={`${F}campfire-crackles.mp3`} at={K.aag} until={K.ek} vol={0.58} duck={duck} loop />
      <Cue src={`${R}fire-swoosh-burning.mp3`} at={K.aag} vol={0.78} duck={duck} />

      {/* JS3: Black streak creeping up lone pink thumb + "कल।" */}
      <Cue src={`${H}fast-heartbeat.mp3`} at={K.ek} until={K.js3 - 0.15} vol={0.48} duck={duck} loop />
      <Cue src={`${F}scissors-snip.wav`} at={K.js3 - 0.05} vol={0.88} duck={duck} />
      <Cue src={`${I}sub-boom.wav`} at={K.js3} vol={1.0} duck={duck} />
      <Cue src={`${H}tinnitus-ring.wav`} at={K.js3 + 0.15} until={K.cta - 0.4} vol={0.14} duck={duck} fadeOut={0.6} />
      <Cue src="sound/music/haunted-slow-orchestra.mp3" at={K.black} until={END} vol={0.28} duck={duck} fadeIn={0.8} fadeOut={0.6} />
    </>
  );
};

export const S8Part4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const hit1 = t >= K.js1 && t < K.js1 + 0.45;
  const hit2 = t >= K.js2 && t < K.js2 + 0.45;
  const hit3 = t >= K.js3 && t < K.js3 + 0.45;
  const shake = hit1 || hit2 || hit3 ? 28 : 2;
  const camPush =
    t >= K.haath && t < K.kadi
      ? s8Prog(t, K.haath, K.js1)
      : t >= K.photo && t < K.aag
        ? s8Prog(t, K.photo, K.js2)
        : t >= K.amavas && t < K.black
          ? s8Prog(t, K.amavas, K.js3 + 0.8)
          : 0.1 + 0.08 * Math.sin(t * 0.5);
  const inEnd = t >= K.cta && t < SEAM;
  const nailBadge =
    t >= K.unnees
      ? '🔴 नाख़ून: 19/20 · सिर्फ़ 1 बचा'
      : t >= K.rapid
        ? `🔴 नाख़ून: ${Math.min(19, 11 + Math.floor(s8Prog(t, K.rapid, K.unnees) * 8))}/20`
        : '🔴 नाख़ून: 11/20';

  return (
    <AbsoluteFill style={{ background: '#030304' }}>
      <Flicker amount={t >= K.title && t < K.cta ? 0.045 : 0}>
        <Camera progress={camPush} zoom={[1.01, 1.075]} shake={shake}>
          <AbsoluteFill style={{ filter: 'brightness(1.16) contrast(1.06)' }}>
            <svg width={1080} height={1920} viewBox="0 0 1080 1920">
              <Shot t={t} />
              <S8TensionBeats t={t} at={BEATS} />
            </svg>
          </AbsoluteFill>
        </Camera>
      </Flicker>
      <ColorFlash t={t} at={K.js1} color="#ff2020" peak={0.32} dur={0.2} />
      <ColorFlash t={t} at={K.js2} color="#ffffff" peak={0.4} dur={0.18} />
      <ColorFlash t={t} at={K.js3} color="#ff2020" peak={0.4} dur={0.22} />
      <Vignette strength={0.85} />
      <Grain opacity={0.1} />
      {!inEnd && t < SEAM && (
        <Captions t={t} tl={tl} hidden={['s8p4-hook', 's8p4-open', 's8p4-loop']} top={t < K.title ? 1280 : t >= K.ek ? 980 : 1140} />
      )}
      <S8HookOverlay
        t={t}
        hookEnd={K.hookEnd}
        popAt={K.pop}
        seam={SEAM}
        end={END}
        cta={K.cta}
        line1="आज रात कोई अपना… बाहर जाए…"
        line2Red="तो पीछे मत जाना।"
        top={380}
      />
      <S8TitleCard
        t={t}
        start={K.title}
        end={K.titleEnd}
        partLabel="PART 4"
        subLabel="सौदा"
        counterLabel="🔴 नाख़ून: 11/20"
      />
      {!inEnd && t >= K.rules && t < K.black && (
        <S8Pill label={nailBadge} opacity={1} red size={42} />
      )}
      <S8EndCard
        t={t}
        cta={K.cta}
        seam={SEAM}
        nextPart={5}
        badge="🔴 नाख़ून: 19/20"
        question="अमावस की रात 20वाँ कौन लेगा?"
        commentPrompt="माँ किसका सौदा कर रही थीं? 👇"
      />
      {!inEnd && t >= K.rules && <S8Brand />}
      <SoundDesign />
    </AbsoluteFill>
  );
};

