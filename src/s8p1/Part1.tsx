// नाख़ून मत काटना — PART 1 "पहला नाख़ून" (HauntedToons, Story 8)
// Frame 0 & Loop Seam: Charpai woven ropes snagging pinky nail + poised brass nail cutter ("काट लिए हों… तो एक बार गिन लेना").
// 11 PM village blackout -> Nani sweeping mud corners -> Nani's 60-yr long nails & black pinky ->
// 1 AM snag -> 10 rhythmic cuts (9 in palm) -> JS1 12 pale-grey fingers under cot ("…एक।") -> 4% phone black ->
// paper wrapping -> JS2 paper blast & self-moving black pinky drawing wet `|` line -> matching black pinkies ->
// JS3 throat lunge + black -> Whisper CTA + Part 2 EndCard -> 0.6s Loop.
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S8P1.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import {
  S8CotCutAndUnderBedScene,
  S8EndBg,
  S8FistPaperAndLineScene,
  S8HookCutScene,
  S8VillageSweepScene,
} from '../lib/s8-scenes';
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
const SEAM = s('s8p1-loop').start - 0.15; // S1P1 standard: frame-0 shot + far "…एक।" loop voice
const duck = s8MakeDuck(typedData);

export const K = {
  hook: s('s8p1-hook').start,
  hookEnd: s('s8p1-hook').end,
  pop: s8WordAt(tl, 's8p1-hook', 'गिन', s('s8p1-hook').end - 1.0) - 0.05,
  title: s('s8p1-hook').end + 0.15,
  titleEnd: s('s8p1-gaon').start - 0.2,
  gaon: s('s8p1-gaon').start - 0.15,
  sweep: s8WordAt(tl, 's8p1-gaon', 'लालटेन', s('s8p1-gaon').start + 5.8) - 0.3,
  niyam: s('s8p1-niyam').start - 0.2,
  naniNails: s('s8p1-saath').start - 0.25,
  ekbaje: s('s8p1-ekbaje').start - 0.2,
  cuts: s('s8p1-chubh').end + 0.2,
  nau: s('s8p1-nau').start - 0.2,
  js1prep: s('s8p1-nau').end + 0.35,
  js1: s('s8p1-ek').start - 0.85,
  ek: s('s8p1-ek').start,
  phone: s('s8p1-ek').end + 0.2,
  maa: s('s8p1-maa').start - 0.3,
  kaagaz: s('s8p1-kaagaz').start - 0.2,
  hila: s('s8p1-hila').start,
  js2: s('s8p1-mutthi').start - 2.8,
  mutthi: s('s8p1-mutthi').start - 0.25,
  ugaa: s('s8p1-ugaa').start - 0.2,
  line: s('s8p1-ugaa').end + 0.2,
  hilaai: s('s8p1-hilaai').start - 0.2,
  badli: s('s8p1-badli').start - 0.2,
  relief: s('s8p1-mutthi2').start - 0.2,
  silence: s('s8p1-mutthi2').end + 0.3,
  maaUngli: s('s8p1-maa-ungli').start,
  dono: s('s8p1-dono').start - 0.15,
  around: s('s8p1-ek-around').start,
  js3: s('s8p1-ek-around').end + 0.8,
  black: s('s8p1-ek-around').end + 2.5,
  cta: s('s8p1-cta').start,
};

export const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t >= SEAM) return <S8HookCutScene t={t - SEAM} redPulse={0} snagPull={0} />;

  if (t < K.title) {
    return (
      <S8HookCutScene
        t={t}
        redPulse={t >= K.pop ? s8Prog(t, K.pop, K.title) : 0}
        snagPull={s8Prog(t, 0, K.hookEnd)}
      />
    );
  }
  if (t < K.gaon) {
    return <S8VillageSweepScene t={t} phase="village" blackout={s8Prog(t, K.title, K.gaon)} />;
  }
  if (t < K.sweep) {
    return <S8VillageSweepScene t={t} phase="village" blackout={s8Prog(t, K.gaon, K.sweep)} />;
  }
  if (t < K.naniNails) {
    return <S8VillageSweepScene t={t} phase="sweep" sweepProg={s8Prog(t, K.sweep, K.naniNails)} />;
  }
  if (t < K.ekbaje) {
    return <S8VillageSweepScene t={t} phase="nani-nails" />;
  }
  if (t < K.cuts) {
    return <S8HookCutScene t={t} snagPull={s8Prog(t, K.ekbaje, K.cuts)} redPulse={0.35} />;
  }
  if (t < K.nau) {
    const cutCount = 1 + Math.floor(s8Prog(t, K.cuts, K.nau - 0.3) * 10);
    return <S8CotCutAndUnderBedScene t={t} mode="cut" cutCount={cutCount} />;
  }
  if (t < K.js1prep) {
    return <S8CotCutAndUnderBedScene t={t} mode="cut" cutCount={10} />;
  }
  if (t < K.phone) {
    return <S8CotCutAndUnderBedScene t={t} mode="underbed" jsReach={s8Prog(t, K.js1prep, K.ek + 0.5)} />;
  }
  if (t < K.maa) {
    return <S8CotCutAndUnderBedScene t={t} mode="phone" phoneDark={s8Prog(t, K.phone, K.maa)} />;
  }
  if (t < K.kaagaz) {
    return <S8CotCutAndUnderBedScene t={t} mode="maa" />;
  }
  if (t < K.js2) {
    return <S8CotCutAndUnderBedScene t={t} mode="kaagaz" />;
  }
  if (t < K.ugaa) {
    return <S8FistPaperAndLineScene t={t} mode="scratch" burstPaper={s8Prog(t, K.js2, K.mutthi)} lineLen={0} />;
  }
  if (t < K.line) {
    return <S8FistPaperAndLineScene t={t} mode="regrow" />;
  }
  if (t < K.badli) {
    return <S8FistPaperAndLineScene t={t} mode="scratch" lineLen={s8Prog(t, K.line, K.hilaai + 2.2)} />;
  }
  if (t < K.relief) {
    return <S8FistPaperAndLineScene t={t} mode="nani-match" />;
  }
  if (t < K.dono) {
    return <S8FistPaperAndLineScene t={t} mode="clench" pulse={t < s('s8p1-mutthi2').end - 0.6 ? 1 : 0} />;
  }
  if (t < K.js3) {
    return <S8FistPaperAndLineScene t={t} mode="maa-grip" grip={s8Prog(t, K.dono, K.js3)} />;
  }
  if (t < K.black) {
    return <S8FistPaperAndLineScene t={t} mode="throat" lunge={s8Prog(t, K.js3 - 0.3, K.js3 + 0.65)} />;
  }
  if (t < K.cta) return <rect width={1080} height={1920} fill="#020204" />;
  return <S8EndBg t={t} />;
};

export const SoundDesign: React.FC = () => {
  const F = 'soundeffect/foley/';
  const G = 'soundeffect/glitch/';
  const H = 'soundeffect/human/';
  const I = 'soundeffect/impacts/';
  const R = 'soundeffect/risers/';
  const SCARES = [K.js1, K.js2, K.js3];
  const Cue: React.FC<Omit<React.ComponentProps<typeof S8Cue>, 'scares'>> = (p) => <S8Cue {...p} scares={SCARES} />;
  const cutTimes = Array.from({ length: 10 }, (_, i) => K.cuts + 0.25 + i * 0.48);

  return (
    <>
      <S8VoiceTracks tlData={typedData} />
      {/* Rule 1: 0.1s opening danger sound before narration ("कट") */}
      <Cue src={`${F}scissors-snip.wav`} at={0.08} vol={0.86} duck={duck} />

      {/* Continuous midnight cricket + dark room tone + full horror score arc across all acts (0 -> END) */}
      <Cue src="sound/ambience/night-crickets-loop.mp3" at={0} until={K.js1 - 0.3} vol={0.14} duck={duck} loop />
      <Cue src="sound/ambience/dark-room-tone.mp3" at={0} until={END} vol={0.16} duck={duck} loop />
      <Cue src="sound/drones/low-drone-loop.wav" at={K.title} until={K.silence} vol={0.12} duck={duck} loop fadeIn={0.8} />
      <Cue src="sound/music/fright-night.mp3" at={K.title} until={K.cuts} vol={0.38} duck={duck} loop fadeIn={0.4} fadeOut={0.7} />
      <Cue src="sound/music/tapis-score.mp3" at={K.cuts} until={K.js1prep} vol={0.28} duck={duck} loop fadeIn={0.7} fadeOut={0.2} />
      <Cue src="sound/music/tapis-score.mp3" at={K.maa} until={K.mutthi} vol={0.26} duck={duck} loop fadeIn={1.2} fadeOut={0.6} />
      <Cue src="sound/music/delirium-drone.mp3" at={K.mutthi} until={K.silence} vol={0.21} duck={duck} loop fadeIn={0.6} fadeOut={0.3} />
      <Cue src="sound/drones/horror-choir-transition.mp3" at={K.badli - 0.6} until={K.silence} vol={0.48} duck={duck} fadeIn={0.2} fadeOut={0.3} />
      {/* S1P1 standard row 7: ~3s silence weapon (only heartbeat + breathing) before the count circles his head and JS3 */}
      <Cue src={`${H}slow-heartbeat.mp3`} at={K.silence} until={K.js3 - 0.1} vol={0.5} duck={duck} loop />
      <Cue src={`${H}sleep-breathing.mp3`} at={K.silence} until={K.maaUngli} vol={0.3} duck={duck} />
      {/* personal twist reveal: grey hand under Maa's cot holding her finger */}
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.dono} vol={0.9} duck={duck} />
      <Cue src={`${I}sub-boom.wav`} at={K.dono} vol={0.95} duck={duck} />
      <Cue src={`${F}nail-scratch.wav`} at={K.dono + 0.4} until={K.js3 - 0.9} vol={0.4} duck={duck} />

      {/* Title card + 11 PM village blackout + sweeping mud room */}
      <Cue src={`${I}sub-boom.wav`} at={K.title} vol={0.62} duck={duck} />
      <Cue src={`${G}power-cut.wav`} at={K.gaon + 4.4} vol={0.85} duck={duck} />
      <Cue src={`${F}razai-drag.wav`} at={K.sweep} until={K.niyam} vol={0.35} duck={duck} loop />
      <Cue src={`${F}fire-match-lighting.mp3`} at={K.naniNails - 0.3} vol={0.58} duck={duck} />
      <Cue src={`${F}diya-flame-flutter.wav`} at={K.naniNails} until={K.ekbaje} vol={0.42} duck={duck} />

      {/* 10 rhythmic nail cuts (tightening tension before JS1) */}
      {cutTimes.map((ct, idx) => (
        <Cue key={idx} src={`${F}scissors-snip.wav`} at={ct} vol={idx === 9 ? 0.94 : 0.76} duck={duck} />
      ))}
      <Cue src={`${H}slow-heartbeat.mp3`} at={K.nau} until={K.js1 - 0.15} vol={0.45} duck={duck} loop />

      {/* JS1 (<= 60s!): Creeping pale fingers under cot + "एक" + sub boom + tinnitus + 4% phone cutoff */}
      <Cue src={`${R}horror-swish.mp3`} at={K.js1 - 0.35} until={K.js1 + 0.1} vol={0.55} duck={duck} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js1} until={K.js1 + 1.5} vol={1.0} duck={duck} fadeOut={0.4} />
      <Cue src={`${I}trailer-whoosh-hit.mp3`} at={K.js1 + 0.02} vol={0.92} duck={duck} />
      <Cue src={`${I}sub-boom.wav`} at={K.js1} vol={1.0} duck={duck} />
      <Cue src={`${F}nail-scratch.wav`} at={K.js1 + 0.25} until={K.ek} vol={0.38} duck={duck} />
      <Cue src={`${H}tinnitus-ring.wav`} at={K.ek + 0.25} until={K.maa} vol={0.14} duck={duck} fadeOut={0.6} />
      <Cue src={`${F}phone-vibrate.wav`} at={K.phone} vol={0.68} duck={duck} />
      <Cue src={`${G}power-cut.wav`} at={K.phone + 1.1} vol={0.78} duck={duck} />
      <Cue src={`${H}sleep-breathing.mp3`} at={K.maa} until={K.kaagaz} vol={0.35} duck={duck} />
      <Cue src={`${F}old-snore.wav`} at={K.maa + 0.6} vol={0.28} duck={duck} />

      {/* JS2: Paper blast in clenched fist + chitin rasp + dragging line `|` */}
      <Cue src={`${F}paper-rip.wav`} at={K.kaagaz + 1.8} vol={0.68} duck={duck} />
      {/* no dead air before JS2: tak-tak from under the cot, then the paper moves inside the fist */}
      <Cue src={`${F}nail-scratch.wav`} at={s('s8p1-kaagaz').end + 1.4} until={K.hila - 0.3} vol={0.5} duck={duck} />
      <Cue src={`${F}paper-rip.wav`} at={K.hila + 1.6} vol={0.4} duck={duck} />
      <Cue src={`${F}papers-windstorm.mp3`} at={K.js2 + 0.4} until={K.mutthi} vol={0.62} duck={duck} fadeOut={0.4} />
      {/* 🤫 JS2: the paper bursts in silence, the sub-hit lands 0.4s later */}
      <Cue src={`${I}sub-boom.wav`} at={K.js2 + 0.4} vol={1.0} duck={duck} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.js2 + 0.4} vol={0.6} duck={duck} />
      <Cue src="sound/ambience/termites.wav" at={K.mutthi} until={K.line} vol={0.22} duck={duck} />
      <Cue src={`${F}nail-scratch.wav`} at={K.line} until={K.badli} vol={0.42} duck={duck} loop />
      <Cue src={`${H}creepy-heavy-breathing.mp3`} at={K.hilaai} until={K.relief} vol={0.32} duck={duck} fadeOut={0.4} />
      <Cue src={`${H}strong-breathing.mp3`} at={K.relief + 1.6} until={K.silence} vol={0.3} duck={duck} fadeOut={0.4} />

      {/* JS3: Throat lunge scream + hard low hit -> blackout -> whisper CTA + EndCard music */}
      <Cue src={`${R}thriller-impact-swell.mp3`} at={K.js3 - 0.85} until={K.js3 + 0.05} vol={0.78} duck={duck} />
      <Cue src={`${R}terror-sweep.mp3`} at={K.js3 - 0.75} until={K.js3 + 0.05} vol={0.65} duck={duck} />
      <Cue src={`${I}hard-horror-hit-low.wav`} at={K.js3} vol={1.0} duck={duck} />
      <Cue src={`${I}epic-whoosh-impact.mp3`} at={K.js3 + 0.02} vol={0.95} duck={duck} />
      <Cue src={`${I}sub-boom.wav`} at={K.js3} vol={1.0} duck={duck} />
      <Cue src={`${H}creature-scream.mp3`} at={K.js3 + 0.05} until={K.black} vol={0.88} duck={duck} fadeOut={0.3} />
      <Cue src={`${H}tinnitus-ring.wav`} at={K.js3 + 0.25} until={K.cta - 0.5} vol={0.14} duck={duck} fadeOut={0.6} />
      <Cue src="sound/music/haunted-slow-orchestra.mp3" at={K.black} until={END} vol={0.36} duck={duck} fadeIn={0.8} fadeOut={0.6} />
    </>
  );
};

export const S8Part1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const hit1 = t >= K.js1 && t < K.js1 + 0.45;
  const hit2 = t >= K.js2 && t < K.js2 + 0.45;
  const hit3 = t >= K.js3 && t < K.js3 + 0.45;
  const hitG = (t >= K.dono && t < K.dono + 0.3) || (t >= K.hila + 1.6 && t < K.hila + 1.8);
  const shake = hit1 || hit2 || hit3 ? 28 : hitG ? 14 : 2;
  const camPush =
    t >= K.cuts && t < K.phone
      ? s8Prog(t, K.cuts, K.js1)
      : t >= K.kaagaz && t < K.ugaa
        ? s8Prog(t, K.kaagaz, K.js2)
        : t >= K.hilaai && t < K.black
          ? s8Prog(t, K.hilaai, K.js3)
          : 0.1 + 0.08 * Math.sin(t * 0.5);
  const inEnd = t >= K.cta && t < SEAM;
  const counterLabel =
    t >= K.badli
      ? '🔴 नाख़ून: 1/20'
      : t >= K.nau
        ? '🔴 कटे: 9/10'
        : t >= K.cuts
          ? `कटे: ${Math.min(10, 1 + Math.floor(s8Prog(t, K.cuts, K.nau) * 10))}/10`
          : undefined;

  return (
    <AbsoluteFill style={{ background: '#030304' }}>
      <Flicker amount={t >= K.title && t < K.cta ? 0.045 : 0}>
        <Camera progress={camPush} zoom={[1.01, 1.075]} shake={shake}>
          <AbsoluteFill style={{ filter: 'brightness(1.16) contrast(1.06)' }}>
            <svg width={1080} height={1920} viewBox="0 0 1080 1920">
              <Shot t={t} />
            </svg>
          </AbsoluteFill>
        </Camera>
      </Flicker>
      <ColorFlash t={t} at={K.js1} color="#ff2020" peak={0.32} dur={0.22} />
      <ColorFlash t={t} at={K.js2} color="#ffffff" peak={0.38} dur={0.18} />
      <ColorFlash t={t} at={K.js3} color="#ff2020" peak={0.42} dur={0.25} />
      <Vignette strength={0.84} />
      <Grain opacity={0.1} />
      {!inEnd && t < SEAM && (
        <Captions t={t} tl={tl} hidden={['s8p1-hook', 's8p1-open', 's8p1-loop']} top={t < K.title ? 1280 : (t >= K.relief && t < K.black) || (t >= K.kaagaz && t < K.js2) ? 380 : 1140} />
      )}
      <S8HookOverlay
        t={t}
        hookEnd={K.hookEnd}
        popAt={K.pop}
        seam={SEAM}
        end={END}
        cta={K.cta}
        line1="आज रात… नाख़ून मत काटना।"
        line2Red="सारे हैं ना?"
      />
      <S8TitleCard
        t={t}
        start={K.title}
        end={K.titleEnd}
        partLabel="PART 1"
        subLabel="पहला नाख़ून"
        counterLabel="🔴 नाख़ून: 0/20"
      />
      {!inEnd && counterLabel && t < K.black && !(t >= K.js1prep - 0.2 && t < K.js1 + 1.6) && (
        <S8Pill label={counterLabel} opacity={1} red={t >= K.nau} />
      )}
      <S8EndCard
        t={t}
        cta={K.cta}
        seam={SEAM}
        nextPart={2}
        badge="🔴 नाख़ून: 1/20"
        question="नानी की उँगली 60 साल से काली क्यों है?"
        commentPrompt="आपके घर में रात को नाख़ून काटने पर कौन डाँटता है?"
      />
      {!inEnd && t >= K.gaon && <S8Brand />}
      <SoundDesign />
    </AbsoluteFill>
  );
};

