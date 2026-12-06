// आईना मत देखना — PART 1 "पहली देरी" (HauntedToons, Story 9). Script: story9/scriptStory/part01-script.md
// Frame 0 & loop seam: Kabir's face in the black phone screen. Dada's far "…इधर देख।" opens and closes the reel.
// Corridor of cloth-covered mirrors -> Dadi's rule (diya) -> 2 AM dare -> JS1 late blink (देरी 1/7) ->
// Maa's video ("इधर देख" catchphrase) -> door call -> kothri: Chinki, eyes shut, cloth untied ->
// JS2 old hand on reflected Chinki's shoulder (shh) -> rope tied, phone face-down (false relief) ->
// clock starts, 3.8s ticking -> Chinki: "…दादा जी तकिये के नीचे से बोल रहे हैं।" -> she turns the black screen to him -> 3s tick-tick ->
// "कबीर… बेटा… बस एक बार… इधर देख।" -> JS3 palm presses out of the screen -> Dadi flips it -> "टक" -> CTA -> loop.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S9P1.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import {
  S9CorridorScene,
  S9CotScene,
  S9DadiScene,
  S9EndBg,
  S9FlipScene,
  S9KothriScene,
  S9PhoneFaceScene,
} from '../lib/s9-scenes';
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
  s8ScareDip,
} from '../lib/s8-ui';

const typedData = tlData as TimelineData;
export const tl = makeTimeline(typedData);
const s = tl.seg;
const END = tl.duration;
const SEAM = s('s9p1-loop').start - 0.15;
const duck = s8MakeDuck(typedData);

export const K = {
  hookEnd: s('s9p1-hook2').end,
  pop: s8WordAt(tl, 's9p1-hook2', 'झपका', s('s9p1-hook2').end - 1.2) - 0.05,
  title: s('s9p1-hook2').end + 0.15,
  titleEnd: s('s9p1-haveli').start - 0.15,
  haveli: s('s9p1-haveli').start - 0.15,
  niyam: s('s9p1-niyam').start - 0.2,
  flame: s('s9p1-niyam').end + 0.25,
  niyam2: s('s9p1-niyam2').start - 0.15,
  raat: s('s9p1-dobaje').start - 0.2,
  screenOff: s8WordAt(tl, 's9p1-dobaje', 'बंद', s('s9p1-dobaje').start + 4.0),
  palak: s('s9p1-palak').start,
  js1: s('s9p1-palak').end + 1.05, // exactly one heartbeat after his blink
  maa: s('s9p1-video').start - 0.3,
  maaScreen: s('s9p1-maa-screen').start - 0.2,
  door: s('s9p1-door').start - 0.3,
  chinkiGone: s8WordAt(tl, 's9p1-nahi', 'चिंकी', s('s9p1-nahi').start + 3.6) - 0.2,
  kothri: s('s9p1-kothri').start - 0.2,
  kona: s('s9p1-kona').start - 0.2,
  js2: s('s9p1-shh').start - 1.6,
  bandhi: s('s9p1-bandhi').start - 0.2,
  rahat: s('s9p1-rahat').start - 0.2,
  silence: s('s9p1-rahat').end + 0.25,
  chinki: s('s9p1-chinki').start - 0.2,
  abhi: s8WordAt(tl, 's9p1-abhi', 'दिखा', s('s9p1-abhi').start + 5.5),
  ripple: s8WordAt(tl, 's9p1-niyam', 'पानी', s('s9p1-niyam').start + 5.5) - 0.2,
  saat: s8WordAt(tl, 's9p1-niyam2', 'सात', s('s9p1-niyam2').start + 6) - 0.3,
  close: s('s9p1-close').start,
  js3: s('s9p1-close').end + 0.35,
  flip: s('s9p1-haath').start - 0.5,
  tak: s('s9p1-chaadar').end + 0.5,
  black: s('s9p1-chaadar').end + 0.65,
  cta: s('s9p1-cta').start - 0.15,
};

const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t >= SEAM) return <S9PhoneFaceScene t={t - SEAM} />;
  if (t < K.title) {
    // frame-0 Easter egg: on "झपका" the reflection blinks ~4 frames late
    const late = K.pop + 0.13;
    const eyes = t >= late && t < late + 0.2 ? 0 : 1;
    return <S9PhoneFaceScene t={t} refEyes={eyes} />;
  }
  if (t < K.niyam) return <S9CorridorScene t={t} sway={s8Prog(t, K.haveli + 3, K.haveli + 6)} />;
  if (t < K.niyam2) {
    return <S9DadiScene t={t} mode="wide" flameUp={t >= K.flame ? s8Prog(t, K.flame, K.flame + 0.25) : 0} ripple={t >= K.ripple ? s8Prog(t, K.ripple, K.ripple + 2.5) : 0} />;
  }
  // rule-6 tension beat on "सात सेकंड हुए…": the corridor mirror's rope pulls taut by itself
  if (t >= K.saat && t < K.saat + 2.6) return <S9CorridorScene t={t} ropePull={s8Prog(t, K.saat, K.saat + 0.6)} lit={0.6} />;
  if (t < K.raat) return <S9DadiScene t={t} mode="eye" />;
  if (t < s('s9p1-der').start - 0.1) {
    const screen = t < K.screenOff ? 1 : 0;
    // his blink at "पलक"; the reflection keeps staring one heartbeat, then blinks (JS1), then stares
    const refEyes = t >= K.js1 - 0.05 && t < K.js1 + 0.2 ? 0 : 1;
    const stare = t >= K.js1 + 0.2 ? 1 : 0;
    const drop = s8Prog(t, K.js1 + 1.45, K.js1 + 2.15);
    const lunge = s8Prog(t, K.js1 + 0.2, K.js1 + 0.45);
    // 18+ pass: as the phone falls, the reflection's mouth stretches into Dada's dentures grin (jaw crack)
    const grin = s8Prog(t, K.js1 + 0.5, K.js1 + 1.05);
    return <S9PhoneFaceScene t={t} screen={screen} refEyes={refEyes} stare={stare} drop={drop} lunge={lunge} grin={grin} />;
  }
  if (t < K.maa) return <S9PhoneFaceScene t={t} drop={1} stare={1} grin={1} lanternLight={0.35} />;
  if (t < K.maaScreen) return <S9CotScene t={t} mode="maa" maaPhone={1} />;
  if (t < K.door) return <S9CotScene t={t} mode="maa" maaPhone={0.22} lamp={0.4} />;
  if (t < K.chinkiGone) return <S9CorridorScene t={t} sway={0.8} lit={0.55} />; // the call: kothri door ajar at the end
  if (t < K.kothri) return <S9CotScene t={t} mode="empty" lamp={0.65} />;
  if (t < K.kona) return <S9CorridorScene t={t} sway={0.6} lit={0.95} />;
  if (t < K.bandhi) {
    return (
      <S9KothriScene
        t={t}
        cover={0.5}
        handOn={s8Prog(t, K.js2 - 1.3, K.js2 - 0.4)}
        shh={s8Prog(t, K.js2 - 0.4, K.js2 + 0.5) * (1 - s8Prog(t, K.js2 + 1.0, K.js2 + 1.5))}
      />
    );
  }
  if (t < K.rahat) return <S9KothriScene t={t} cover={0.5 + 0.5 * s8Prog(t, K.bandhi + 0.5, K.bandhi + 3.2)} chinki={t < K.bandhi + 3.4} />;
  if (t < K.chinki) return <S9CotScene t={t} mode="relief" lamp={0.6} clockRun={t >= K.silence} />;
  if (t < K.abhi) return <S9CotScene t={t} mode="chinki" lamp={0.55} clockRun />;
  if (t < K.flip) {
    return <S9PhoneFaceScene t={t} chinkiHold lanternLight={0.4} hand={s8Prog(t, K.js3 - 0.08, K.js3 + 0.2)} smear={s8Prog(t, K.js3 + 0.1, K.js3 + 0.6)} stare={t >= K.close ? 0.6 : 0} />;
  }
  if (t < K.black) return <S9FlipScene t={t} press={s8Prog(t, K.flip, K.flip + 0.5)} tak={t >= K.tak ? 1 - s8Prog(t, K.tak, K.tak + 0.3) : 0} />;
  if (t < K.cta) return <rect width={1080} height={1920} fill="#020204" />;
  return <S9EndBg t={t} />;
};

// S1 P1's secret: one deep drone that never stops (raat -> cut) and keeps rising toward the climax.
// Here it runs the whole reel (frame 0 -> loop seam -> end, so the loop matches), ducks under voices,
// dips before every scare (so the hits still jump >= +10 dB), and swells into JS3.
const DRONE_CURVE = (t: number) =>
  interpolate(
    t,
    [0, K.title, K.raat, K.door, K.kona, K.silence, K.js3, K.flip, K.black, SEAM, END],
    [0.1, 0.12, 0.15, 0.18, 0.22, 0.24, 0.34, 0.26, 0.14, 0.1, 0.1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );
const DroneBed: React.FC<{ src: string; from: number; to: number; gain: number; scares: readonly number[] }> = ({ src, from, to, gain, scares }) => (
  <Sequence from={Math.round(from * 30)} durationInFrames={Math.round((to - from) * 30)}>
    <Html5Audio
      src={staticFile(src)}
      loop
      volume={(f) => {
        const t = from + f / 30;
        const fi = Math.min(1, (t - from) / 1.2);
        const v = DRONE_CURVE(t) * gain * fi * duck(t) * s8ScareDip(t, scares);
        return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0;
      }}
    />
  </Sequence>
);

const SoundDesign: React.FC = () => {
  const F = 'soundeffect/foley/';
  const G = 'soundeffect/glitch/';
  const H = 'soundeffect/human/';
  const I = 'soundeffect/impacts/';
  const R = 'soundeffect/risers/';
  const SCARES = [K.js1, K.js2, K.js3];
  const Cue: React.FC<Omit<React.ComponentProps<typeof S8Cue>, 'scares'>> = (p) => <S8Cue {...p} scares={SCARES} bedGain={0.27} />; // other beds x0.5: the constant S1-style drone now fills the gaps (bed must stay 8-16 dB under voice)
  return (
    <>
      <S8VoiceTracks tlData={typedData} />
      {/* the never-ending drone (S1 P1 style) + a creepy organ layer from the door call to the black */}
      <DroneBed src="sound/drones/low-drone-loop.wav" from={0} to={END} gain={1} scares={SCARES} />
      <DroneBed src="sound/drones/creepy-organ-drone.mp3" from={K.door} to={K.black} gain={0.5} scares={SCARES} />
      {/* continuous night: crickets + room tone (never digital zero) */}
      <Cue src="sound/ambience/night-crickets-loop.mp3" at={0} until={K.door} vol={0.14} duck={duck} loop />
      <Cue src="sound/ambience/dark-room-tone.mp3" at={0} until={END} vol={0.18} duck={duck} loop />
      <Cue src="sound/ambience/soft-wind-interior.mp3" at={K.door} until={K.rahat} vol={0.14} duck={duck} loop fadeIn={0.8} />
      <Cue src="sound/ambience/night-crickets-loop.mp3" at={SEAM} until={END} vol={0.14} duck={duck} loop />

      {/* music in every act; cut on silent beats */}
      <Cue src="sound/music/xanthos-drone.mp3" at={0.3} until={K.title} vol={0.3} duck={duck} fadeIn={0.4} />
      <Cue src={`${I}sub-boom.wav`} at={K.title} vol={0.6} duck={duck} />
      <Cue src="sound/music/haunted-slow-orchestra.mp3" at={K.title} until={K.niyam} vol={0.3} duck={duck} fadeIn={0.2} fadeOut={0.8} />
      <Cue src={`${F}razai-drag.wav`} at={K.haveli + 3} until={K.haveli + 6} vol={0.3} duck={duck} />
      <Cue src="sound/music/piano-horror.mp3" at={K.niyam} until={s('s9p1-niyam2').end} vol={0.3} duck={duck} loop fadeIn={0.6} fadeOut={0.2} />
      <Cue src={`${F}diya-flame-flutter.wav`} at={K.niyam} until={K.raat} vol={0.4} duck={duck} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.flame} vol={0.55} duck={duck} />
      <Cue src={`${F}well-drip.wav`} at={K.ripple} vol={0.55} duck={duck} />
      <Cue src={`${F}creaky-wood.mp3`} at={K.saat} until={K.saat + 2.4} vol={0.55} duck={duck} />
      <Cue src={`${F}thread-pull.wav`} at={K.saat + 0.1} vol={0.6} duck={duck} />
      <Cue src="sound/music/selpan-drone.mp3" at={K.raat} until={K.palak} vol={0.22} duck={duck} fadeIn={0.8} fadeOut={0.4} />
      <Cue src={`${F}notif-ping.wav`} at={K.screenOff - 0.05} vol={0.35} duck={duck} />

      {/* JS1: one heartbeat, then the late blink */}
      <Cue src={`${H}single-heartbeat.mp3`} at={s('s9p1-palak').end + 0.05} vol={0.55} duck={duck} />
      <Cue src={`${R}horror-swish.mp3`} at={K.js1 - 0.35} until={K.js1 + 0.1} vol={0.5} duck={duck} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js1} until={K.js1 + 1.6} vol={1} duck={duck} fadeOut={0.4} />
      <Cue src={`${I}sub-boom.wav`} at={K.js1} vol={1} duck={duck} />
      <Cue src={`${F}earth-thud.wav`} at={K.js1 + 2.1} vol={0.6} duck={duck} />
      {/* 18+: the reflection's jaw cracks open into the grin */}
      <Cue src={`${F}neck-creak.wav`} at={K.js1 + 0.5} vol={0.7} duck={duck} />
      <Cue src={`${F}bone-snap.wav`} at={K.js1 + 0.85} vol={0.6} duck={duck} />
      <Cue src={`${H}tinnitus-ring.wav`} at={K.js1 + 0.3} until={K.maa} vol={0.14} duck={duck} fadeOut={0.6} />

      {/* Maa's grief: tapis score under the video */}
      <Cue src="sound/music/tapis-score.mp3" at={K.maa} until={K.door - 0.3} vol={0.26} duck={duck} loop fadeIn={1} fadeOut={0.8} />
      <Cue src={`${H}sad-crying.mp3`} at={K.maa + 2} until={K.maaScreen + 4} vol={0.07} duck={duck} fadeIn={1} fadeOut={1} />
      <Cue src={`${G}call-end.wav`} at={K.maaScreen - 0.1} vol={0.3} duck={duck} />

      {/* door call -> kothri walk */}
      <Cue src="sound/music/echoes-drone.mp3" at={K.door} until={K.js2 - 1.5} vol={0.26} duck={duck} loop fadeIn={0.8} fadeOut={0.3} />
      <Cue src={`${F}barefoot-steps.wav`} at={K.kothri} until={K.kona + 1} vol={0.45} duck={duck} />
      <Cue src={`${F}slow-floorboard-creak.mp3`} at={K.kothri + 1.2} vol={0.4} duck={duck} />
      <Cue src={`${F}thread-pull.wav`} at={K.kona + 1.5} vol={0.35} duck={duck} />

      {/* JS2 🤫: silent hand + shh, then the sub-hit and a glass crack */}
      <Cue src={`${I}sub-boom.wav`} at={K.js2 + 0.5} vol={1} duck={duck} />
      <Cue src={`${G}glass-crack.wav`} at={K.js2 + 0.5} vol={0.75} duck={duck} />
      <Cue src={`${H}whispers.mp3`} at={K.js2 + 0.6} until={K.bandhi} vol={0.18} duck={duck} fadeOut={0.5} />
      <Cue src="sound/music/delirium-drone.mp3" at={K.js2 + 0.6} until={K.rahat} vol={0.24} duck={duck} fadeIn={0.4} fadeOut={0.5} />
      <Cue src={`${F}thread-pull.wav`} at={K.bandhi + 0.8} vol={0.5} duck={duck} />
      <Cue src={`${F}barefoot-steps.wav`} at={K.bandhi + 3} until={K.rahat + 0.5} vol={0.5} duck={duck} />
      <Cue src={`${H}strong-breathing.mp3`} at={K.bandhi} until={K.rahat + 2} vol={0.28} duck={duck} fadeOut={0.6} />

      {/* false relief, then the silence weapon: the stopped clock starts ticking */}
      <Cue src="sound/drones/cinematic-room-tone.mp3" at={K.rahat} until={K.silence} vol={0.2} duck={duck} fadeOut={0.3} />
      <Cue src={`${F}clock-tick-tock.mp3`} at={K.silence} until={K.js3} vol={0.42} duck={duck} loop />
      <Cue src={`${H}slow-heartbeat.mp3`} at={K.silence} until={K.js3 - 0.1} vol={0.45} duck={duck} loop />
      <Cue src={`${H}child-breath.wav`} at={K.chinki - 1.5} until={K.abhi} vol={0.2} duck={duck} />
      {/* 18+: in the silence, a wet old breath right at the ear; before JS3, a nail tapping from inside the phone under the pillow */}
      <Cue src={`${H}single-zombie-breath.mp3`} at={K.silence + 1.4} vol={0.24} duck={duck} />
      <Cue src={`${F}wood-tak-2.wav`} at={s('s9p1-abhi').end + 1.2} vol={0.3} duck={duck} />
      <Cue src={`${F}wood-tak-2.wav`} at={s('s9p1-abhi').end + 2.3} vol={0.36} duck={duck} />
      <Cue src="sound/drones/suspense-mystery-bass.mp3" at={K.abhi} until={s('s9p1-abhi').end} vol={0.24} duck={duck} fadeIn={0.6} fadeOut={0.3} />

      {/* 18+: Dada's close plea doubled by a slowed, deeper copy of itself (the hunger under the love) */}
      <Sequence from={Math.round(s('s9p1-close').start * 30)} durationInFrames={Math.round((K.js3 - s('s9p1-close').start) * 30)}>
        <Html5Audio src={staticFile('story9/voiceover/part1/fx/s9p1-close.wav')} playbackRate={0.84} volume={0.3} />
      </Sequence>
      {/* JS3: palm out of the screen */}
      <Cue src={`${R}thriller-impact-swell.mp3`} at={K.js3 - 0.85} until={K.js3 + 0.05} vol={0.75} duck={duck} />
      <Cue src={`${I}hard-horror-hit-low.wav`} at={K.js3} vol={1} duck={duck} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.js3} vol={1} duck={duck} />
      <Cue src={`${I}sub-boom.wav`} at={K.js3} vol={1} duck={duck} />
      <Cue src={`${F}glass-slide.wav`} at={K.js3 + 0.05} vol={0.8} duck={duck} />
      {/* 18+: long nails dragging down the inside of the glass, a dead man's breath behind it */}
      <Cue src={`${F}nail-scratch.wav`} at={K.js3 + 0.4} until={K.js3 + 1.6} vol={0.5} duck={duck} fadeOut={0.3} />
      <Cue src={`${H}gasping-zombie.mp3`} at={K.js3 + 0.6} until={K.flip - 0.4} vol={0.1} duck={duck} fadeOut={0.4} />
      <Cue src={`${H}tinnitus-ring.wav`} at={K.js3 + 0.3} until={K.flip + 1} vol={0.14} duck={duck} fadeOut={0.5} />

      {/* Dadi + cliff "टक" */}
      <Cue src={`${F}slow-floorboard-creak.mp3`} at={K.flip - 0.6} vol={0.5} duck={duck} />
      <Cue src={`${F}wood-hit.mp3`} at={K.flip + 0.45} vol={0.9} duck={duck} />
      <Cue src="sound/drones/drone-terror-ambience.mp3" at={K.flip + 0.6} until={K.tak} vol={0.26} duck={duck} fadeIn={0.8} fadeOut={0.2} />
      <Cue src={`${F}wood-tak.wav`} at={K.tak} vol={1} duck={duck} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.tak + 0.02} vol={0.85} duck={duck} />
      <Cue src="sound/music/haunted-slow-orchestra.mp3" at={K.black + 0.4} until={SEAM} vol={0.32} duck={duck} fadeIn={0.8} fadeOut={0.4} />
    </>
  );
};

export const S9Part1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const hit = (a: number) => t >= a && t < a + 0.45;
  const shake = hit(K.js1) || hit(K.js3) ? 28 : hit(K.js2 + 0.5) ? 14 : t >= K.tak && t < K.tak + 0.2 ? 10 : 2;
  const camPush =
    t >= K.raat && t < K.js1
      ? s8Prog(t, K.raat, K.js1)
      : t >= K.kona && t < K.js2 + 0.5
        ? s8Prog(t, K.kona, K.js2 + 0.5)
        : t >= K.abhi && t < K.js3
          ? s8Prog(t, K.abhi, K.js3)
          : 0.1 + 0.08 * Math.sin(t * 0.5);
  const inEnd = t >= K.cta && t < SEAM;
  const counter = t >= K.js1 + 1.6 ? '🔴 देरी: 1/7' : t >= K.raat ? 'देरी: 0/7' : undefined;
  const capTop =
    t < K.title ? 1560 : (t >= K.niyam && t < K.raat) ? 380 : (t >= K.raat && t < K.maa) || (t >= K.abhi && t < K.flip) ? 1600 : (t >= K.kona && t < K.rahat) ? 1700 : t >= K.flip ? 420 : 1140;

  return (
    <AbsoluteFill style={{ background: '#030304' }}>
      <Flicker amount={t >= K.title && t < K.cta ? 0.04 : 0}>
        <Camera progress={camPush} zoom={(t >= K.raat && t < K.js1) || (t >= K.kona && t < K.js2 + 0.5) ? [1.01, 1.25] : [1.01, 1.08]} shake={shake}>
          <AbsoluteFill style={{ filter: 'brightness(1.15) contrast(1.06)' }}>
            <svg width={1080} height={1920} viewBox="0 0 1080 1920">
              <Shot t={t} />
            </svg>
          </AbsoluteFill>
        </Camera>
      </Flicker>
      <ColorFlash t={t} at={K.js1} color="#ffffff" peak={0.35} dur={0.2} />
      <ColorFlash t={t} at={K.js2 + 0.5} color="#bcd3ff" peak={0.22} dur={0.18} />
      <ColorFlash t={t} at={K.js3} color="#ff2020" peak={0.42} dur={0.25} />
      <Vignette strength={0.84} />
      <Grain opacity={0.1} />
      {!inEnd && t < SEAM && <Captions t={t} tl={tl} hidden={['s9p1-open', 's9p1-hook', 's9p1-hook2', 's9p1-loop']} top={capTop} />}
      <S8HookOverlay
        t={t}
        hookEnd={K.hookEnd}
        popAt={K.pop}
        seam={SEAM}
        end={END}
        cta={K.cta}
        line1="आज रात… फ़ोन की काली स्क्रीन में अपना चेहरा मत देखना।"
        line2Red="वो साथ में झपका?"
        line1Size={84}
        top={380}
      />
      <S8TitleCard t={t} start={K.title} end={K.titleEnd} title="आईना मत देखना" partLabel="PART 1" subLabel="पहली देरी" counterLabel="देरी: 0/7" />
      {!inEnd && counter && t < K.black && !(t >= K.js1 - 1.2 && t < K.js1 + 1.6) && (
        <S8Pill label={counter} opacity={1} red={t >= K.js1} size={t >= K.js1 + 1.6 && t < K.js1 + 3.4 ? 64 : 46} />
      )}
      {t >= K.js1 + 1.6 && t < K.js1 + 3.4 && (
        <div style={{ position: 'absolute', top: 350, width: 1080, textAlign: 'center', fontSize: 38, fontWeight: 800, color: '#ff8086', textShadow: '0 0 6px #000, 0 2px 6px #000' }}>
          7 = अंदर
        </div>
      )}
      <S8EndCard
        t={t}
        cta={K.cta}
        seam={SEAM}
        nextPart={2}
        badge="🔴 देरी: 1/7"
        question="दादा जी… आईने के अंदर कैसे पहुँचे?"
        commentPrompt="आपकी फ़ोन स्क्रीन… अभी काली है?"
      />
      {!inEnd && t >= K.haveli && <S8Brand />}
      <SoundDesign />
    </AbsoluteFill>
  );
};
