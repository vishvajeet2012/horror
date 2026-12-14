// कुंडी मत खोलना — PART 1 "तीसरी बार" (HauntedToons, Story 11). Script: story11/scriptStory/part01-script.md
// Frame 0 & loop seam: the chained front door, the kundi rattles, Maa from far outside: "मुन्ना… कुंडी खोल…".
// Rule (Nani, memory): 3 rattles, in a loved one's voice; even the 3rd, don't open; unopened = gone till dawn.
// 2:30 AM, Maa asleep under her rajai -> JS1 (hidden grey hand slides out of the rajai, kundi rattle 💥) 1/3 ->
// rajai breathing -> 2/3 crying at the door -> he holds the chain -> JS2 the door is yanked open against it 💥 ->
// silence -> 3/3 at the tied window behind his head (bangled fingers) -> he doesn't open -> false relief ->
// Nani, plain and sleepy: Maa went out to the tap, she bolted it behind her -> "माँ… बाहर थीं। तो रज़ाई में…" ->
// JS3 the rajai sits up 💥 -> black: Nani whispers the cliff -> CTA -> loop.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S11P1.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { S9DadiScene } from '../lib/s9-scenes';
import { S11DoorScene, S11EndBg, S11RoomScene, S11WindowScene } from '../lib/s11-scenes';
import { S8Brand, S8Cue, S8EndCard, S8HookOverlay, s8MakeDuck, S8Pill, s8Prog, S8TitleCard, S8VoiceTracks, s8ScareDip } from '../lib/s8-ui';

const typedData = tlData as TimelineData;
export const tl = makeTimeline(typedData);
const s = tl.seg;
const END = tl.duration;
const SEAM = s('s11p1-loop').start - 0.15;
const duck = s8MakeDuck(typedData);

export const K = {
  hookEnd: s('s11p1-hook2').end,
  pop: s('s11p1-hook2').start,
  title: s('s11p1-hook2').end + 0.15,
  titleEnd: s('s11p1-ghar').start - 0.15,
  khidki: s('s11p1-khidki').start - 0.15,
  twitch: s('s11p1-khidki').end - 0.5,
  niyam: s('s11p1-niyam').start - 0.2,
  niyam2: s('s11p1-niyam2').start - 0.15,
  ruk: s('s11p1-ruk').start - 0.15,
  niyam3: s('s11p1-niyam3').start - 0.15,
  raat: s('s11p1-raat').start - 0.2,
  js1: s('s11p1-raat').end + 2.4, // silent grey hand out of the rajai, then the kundi rattles
  k1: s('s11p1-k1').start,
  saans: s('s11p1-saans').start - 0.2,
  k2r: s('s11p1-k2').start - 1.0,
  pakad: s('s11p1-pakad').start - 0.15,
  js2: s('s11p1-kheench').start - 1.2, // door yanked open against the chain
  silence: s('s11p1-nahi').end + 0.3,
  k3r: s('s11p1-k3').start - 0.8,
  band: s('s11p1-band').start - 0.2,
  nani: s('s11p1-nani').start - 0.25,
  bahar: s('s11p1-bahar').start - 0.2,
  js3: s('s11p1-to').end + 3.0,
  black: s('s11p1-to').end + 4.4,
  cliffHit: s('s11p1-cliff').end + 0.85,
  cta: s('s11p1-cta').start - 0.15,
};

const decay = (t: number, a: number, d: number) => (t < a ? 0 : Math.max(0, 1 - (t - a) / d));

const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t >= SEAM) return <S11DoorScene t={t - SEAM} rattle={decay(t - SEAM, 0, 1.1)} />;
  if (t < K.title) return <S11DoorScene t={t} rattle={decay(t, 0, 1.1)} />;
  if (t < K.khidki) return <S11RoomScene t={t} lamp={0.55} focus={0.05} />;
  if (t < K.niyam) return <S11WindowScene t={t} twitch={s8Prog(t, K.twitch, K.twitch + 0.35)} />;
  if (t < K.niyam2) return <S9DadiScene t={t} mode="wide" />;
  if (t < K.ruk) return <S9DadiScene t={t} mode="eye" p={s8Prog(t, K.niyam2, K.ruk)} />;
  if (t < K.niyam3) return <S11DoorScene t={t} lit={0.45} dim={0.25} />;
  if (t < K.raat) return <S9DadiScene t={t} mode="wide" flameUp={s8Prog(t, s('s11p1-niyam3').end - 0.3, s('s11p1-niyam3').end)} />;
  if (t < K.js1) {
    // 👁️ nobody notices: a long grey hand slides out of "Maa's" rajai down to the floor during the silence
    return <S11RoomScene t={t} lamp={0.42} focus={0.3 + 0.35 * s8Prog(t, K.raat, K.js1)} handOut={s8Prog(t, s('s11p1-raat').end + 0.3, K.js1 - 0.15)} />;
  }
  if (t < K.saans) return <S11DoorScene t={t} rattle={decay(t, K.js1, 1.6) + 0.25 * decay(t, K.k1, 2.5)} lit={0.6} />;
  if (t < K.k2r) return <S11RoomScene t={t} lamp={0.42} focus={0.6} />;
  if (t < K.pakad) return <S11DoorScene t={t} rattle={decay(t, K.k2r, 2.2) + 0.3 * decay(t, s('s11p1-k2').start + 2, 3)} feet={1} lit={0.6} />;
  if (t < s('s11p1-nahi').end + 0.3) {
    // he grips the chain; it creeps taut (silent), then the door is yanked open an inch and slams back
    const creep = 0.06 * s8Prog(t, s('s11p1-pakad').end + 0.2, K.js2);
    const yank = t >= K.js2 ? Math.max(0, 1 - Math.max(0, t - K.js2 - 0.35) / 0.25) : 0;
    return <S11DoorScene t={t} hands={s8Prog(t, K.pakad, K.pakad + 0.8)} crack={Math.max(creep, yank)} rattle={0.8 * decay(t, K.js2, 2.5)} feet={t < K.js2 ? 1 : 0} lit={0.6} />;
  }
  if (t < K.k3r) return <S11RoomScene t={t} lamp={0.34} focus={0.15} />;
  if (t < K.band) return <S11WindowScene t={t} rattle={0.6 * decay(t, K.k3r, 2) + 0.2} fingers={s8Prog(t, s('s11p1-k3').start + 0.4, s('s11p1-k3').start + 2.2)} lit={0.55} />;
  if (t < K.nani) return <S11RoomScene t={t} lamp={0.6} focus={0.1} />;
  if (t < K.bahar) return <S11RoomScene t={t} lamp={0.6} focus={0.1} naniUp={s8Prog(t, K.nani, K.nani + 1.2)} />;
  if (t < K.black) {
    const rise = 0.4 * s8Prog(t, s('s11p1-to').end + 0.6, K.js3);
    const up = s8Prog(t, K.js3, K.js3 + 0.35);
    return <S11RoomScene t={t} lamp={0.5} focus={0.35 + 0.65 * s8Prog(t, K.bahar, K.js3)} naniUp={1} rise={rise} up={up} />;
  }
  if (t < K.cta) return <rect width={1080} height={1920} fill="#020203" />;
  return <S11EndBg t={t} />;
};

// S1 P1's never-stopping drone: frame 0 -> end, rising to JS3, ducked under voices, dipped before scares.
const DRONE_CURVE = (t: number) =>
  interpolate(t, [0, K.title, K.raat, K.k2r, K.silence, K.js3, K.black, SEAM, END], [0.1, 0.12, 0.15, 0.19, 0.23, 0.34, 0.16, 0.1, 0.1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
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
  // Sound rule 9: ONLY S1 P1's 31 sounds (+ voiceover). The kundi = old-door-lock.
  const F = 'soundeffect/foley/';
  const G = 'soundeffect/glitch/';
  const H = 'soundeffect/human/';
  const I = 'soundeffect/impacts/';
  const R = 'soundeffect/risers/';
  const SCARES = [K.js1, K.js2, K.js3];
  const Cue: React.FC<Omit<React.ComponentProps<typeof S8Cue>, 'scares'>> = (p) => <S8Cue {...p} scares={SCARES} bedGain={0.27} />;
  const to = s('s11p1-to');
  return (
    <>
      <S8VoiceTracks tlData={typedData} />
      <DroneBed src="sound/drones/low-drone-loop.wav" from={0} to={END} gain={1} scares={SCARES} />
      <DroneBed src="sound/drones/creepy-organ-drone.mp3" from={K.k2r} to={K.black} gain={0.5} scares={SCARES} />
      <Cue src="sound/ambience/dark-room-tone.mp3" at={0} until={END} vol={0.18} duck={duck} loop />
      <Cue src="sound/ambience/night-crickets-loop.mp3" at={0} until={s('s11p1-raat').end + 0.2} vol={0.16} duck={duck} loop fadeOut={0.3} />
      <Cue src="sound/ambience/night-crickets-loop.mp3" at={s('s11p1-rahat').start} until={to.end} vol={0.14} duck={duck} loop fadeIn={1} fadeOut={0.2} />
      <Cue src="sound/ambience/night-crickets-loop.mp3" at={SEAM} until={END} vol={0.16} duck={duck} loop />
      {/* "Maa" breathing under the rajai; it stops dead on "तो रज़ाई में…" */}
      <Cue src={`${H}sleep-breathing.mp3`} at={K.raat} until={K.k2r} vol={0.3} duck={duck} loop fadeIn={0.8} />
      <Cue src={`${H}sleep-breathing.mp3`} at={s('s11p1-rahat').start} until={to.end - 0.3} vol={0.26} duck={duck} loop fadeIn={0.6} fadeOut={0.05} />

      {/* frame 0: the kundi rattles at 0.0 (first sound), Maa far */}
      <Cue src={`${F}old-door-lock.mp3`} at={0} vol={0.75} duck={duck} />
      <Cue src="sound/drones/drone-terror-ambience.mp3" at={0.2} until={K.title + 0.3} vol={0.24} duck={duck} fadeIn={1.5} fadeOut={0.3} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.hookEnd - 0.4} vol={0.45} duck={duck} />
      <Cue src={`${I}sub-boom.wav`} at={K.title} vol={0.7} duck={duck} />
      <Cue src={`${I}cinematic-whoosh-deep-impact.mp3`} at={K.title} vol={0.45} duck={duck} />
      <Cue src={`${G}glitch-static.mp3`} at={K.title + 0.03} vol={0.22} duck={duck} />
      <Cue src={`${F}dog-howl-distant.mp3`} at={K.titleEnd + 1.5} vol={0.12} duck={duck} />
      <Cue src={`${F}old-door-lock.mp3`} at={K.twitch} vol={0.22} duck={duck} />

      {/* Nani's memory: music only here (S1), cut dead after the rule */}
      <Cue src="sound/music/haunted-slow-orchestra.mp3" at={K.niyam} until={s('s11p1-niyam3').end + 0.05} vol={0.34} duck={duck} fadeIn={1.2} />
      <Cue src={`${F}diya-flame-flutter.wav`} at={K.niyam} until={K.raat} vol={0.4} duck={duck} loop />
      <Cue src={`${R}flame-out-swoosh.mp3`} at={s('s11p1-niyam3').end + 0.05} vol={0.45} duck={duck} />
      <Cue src={`${G}power-cut.wav`} at={K.raat + 0.1} vol={0.18} duck={duck} />

      {/* JS1: silence, the hidden hand, then the kundi */}
      <Cue src={`${R}horror-swish.mp3`} at={K.js1 - 0.35} until={K.js1 + 0.1} vol={0.45} duck={duck} />
      <Cue src={`${F}old-door-lock.mp3`} at={K.js1} vol={1} duck={duck} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js1} until={K.js1 + 1.6} vol={1} duck={duck} fadeOut={0.4} />
      <Cue src={`${I}sub-boom.wav`} at={K.js1} vol={1} duck={duck} />
      <Cue src={`${H}tinnitus-ring.wav`} at={K.js1 + 0.3} until={K.saans} vol={0.12} duck={duck} fadeOut={0.6} />
      <Cue src={`${F}owl-shriek.mp3`} at={s('s11p1-saans2').end + 0.3} vol={0.1} duck={duck} />

      {/* call 2 at the door */}
      <Cue src={`${F}old-door-lock.mp3`} at={K.k2r} vol={0.85} duck={duck} />
      <Cue src="sound/ambience/terror-night-ambiance.mp3" at={K.k2r} until={K.silence} vol={0.18} duck={duck} fadeIn={1} />
      <Cue src={`${F}old-door-lock.mp3`} at={s('s11p1-k2').start + 2} vol={0.4} duck={duck} />
      <Cue src={`${H}fast-heartbeat.mp3`} at={K.pakad} until={K.js2 - 0.4} vol={0.22} duck={duck} loop fadeOut={0.3} />

      {/* JS2: the chain snaps taut, the door yanked open an inch, slams back */}
      <Cue src={`${F}old-door-lock.mp3`} at={K.js2} vol={1} duck={duck} />
      <Cue src={`${I}horror-impact.mp3`} at={K.js2} vol={0.95} duck={duck} />
      <Cue src={`${I}sub-boom.wav`} at={K.js2} vol={1} duck={duck} />
      <Cue src={`${F}scary-wooden-door-opening.mp3`} at={K.js2 + 0.05} until={K.js2 + 0.6} vol={0.4} duck={duck} fadeOut={0.1} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.js2 + 0.6} vol={0.6} duck={duck} />
      <Cue src={`${H}fast-heartbeat.mp3`} at={K.js2 + 1} until={K.silence} vol={0.24} duck={duck} loop fadeOut={0.6} />

      {/* the silence weapon: clock + slow heartbeat, nothing else */}
      <Cue src={`${F}clock-tick-tock.mp3`} at={K.silence} until={K.band} vol={0.3} duck={duck} loop />
      <Cue src={`${H}slow-heartbeat.mp3`} at={K.silence} until={K.k3r} vol={0.32} duck={duck} loop />
      {/* call 3 at the tied window behind his head */}
      <Cue src={`${F}old-door-lock.mp3`} at={K.k3r} vol={0.45} duck={duck} />
      <Cue src="sound/ambience/scary-graveyard-wind.mp3" at={K.k3r} until={K.band} vol={0.24} duck={duck} fadeIn={0.4} fadeOut={0.5} />
      <Sequence from={Math.round(s('s11p1-k3').start * 30)} durationInFrames={Math.round((s('s11p1-k3').end + 0.3 - s('s11p1-k3').start) * 30)}>
        <Html5Audio src={staticFile('story11/voiceover/part1/fx/s11p1-k3.wav')} playbackRate={0.84} volume={0.28} />
      </Sequence>

      {/* JS3: breathing stops, 3 s of heartbeat only, the rajai sits up */}
      <Cue src={`${H}slow-heartbeat.mp3`} at={to.end} until={K.js3 - 0.05} vol={0.3} duck={duck} loop />
      <Cue src={`${R}reverse-riser.wav`} at={K.js3 - 0.9} until={K.js3 + 0.05} vol={0.22} duck={duck} />
      <Cue src={`${I}horror-impact.mp3`} at={K.js3} vol={1} duck={duck} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js3} vol={0.9} duck={duck} />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.js3} vol={0.8} duck={duck} />
      <Cue src={`${I}sub-boom.wav`} at={K.js3} vol={1} duck={duck} />
      <Cue src={`${H}tinnitus-ring.wav`} at={K.js3 + 0.3} until={s('s11p1-cliff').start + 0.5} vol={0.12} duck={duck} fadeOut={0.6} />

      {/* cliff: Nani's whisper in the dark -> riser -> hit -> orchestra into the end card */}
      <Cue src={`${R}reverse-riser.wav`} at={K.cliffHit - 0.8} until={K.cliffHit + 0.05} vol={0.3} duck={duck} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.cliffHit} vol={0.85} duck={duck} />
      <Cue src={`${I}sub-boom.wav`} at={K.cliffHit} vol={0.9} duck={duck} />
      <Cue src="sound/music/haunted-slow-orchestra.mp3" at={K.cliffHit + 0.3} until={SEAM} vol={0.32} duck={duck} fadeIn={0.8} fadeOut={0.4} />
      {/* loop seam: the same kundi rattle as frame 0 */}
      <Cue src={`${F}old-door-lock.mp3`} at={SEAM} vol={0.75} duck={duck} />
    </>
  );
};

export const S11Part1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const hit = (a: number) => t >= a && t < a + 0.45;
  const shake = hit(K.js1) || hit(K.js3) ? 28 : hit(K.js2) ? 24 : hit(K.cliffHit) ? 14 : 2;
  const pushIn = (t >= K.raat && t < K.js1) || (t >= K.bahar && t < K.js3);
  const camPush = t >= K.raat && t < K.js1 ? s8Prog(t, K.raat, K.js1) : t >= K.bahar && t < K.js3 ? s8Prog(t, K.bahar, K.js3) : 0.1 + 0.08 * Math.sin(t * 0.5);
  const inEnd = t >= K.cta && t < SEAM;
  const count = t >= s('s11p1-k3').start ? 3 : t >= s('s11p1-k2').start ? 2 : t >= K.k1 ? 1 : 0;
  const capTop = t < K.title ? 1560 : t >= K.niyam && t < K.raat ? 1600 : t >= K.black && t < K.cta ? 900 : 1640;

  return (
    <AbsoluteFill style={{ background: '#030304' }}>
      <Flicker amount={t >= K.title && t < K.cta ? 0.04 : 0}>
        <Camera progress={camPush} zoom={pushIn ? [1.01, 1.22] : [1.01, 1.08]} shake={shake}>
          <AbsoluteFill style={{ filter: 'brightness(1.15) contrast(1.06)' }}>
            <svg width={1080} height={1920} viewBox="0 0 1080 1920">
              <Shot t={t} />
            </svg>
          </AbsoluteFill>
        </Camera>
      </Flicker>
      <ColorFlash t={t} at={K.js1} color="#ffffff" peak={0.32} dur={0.2} />
      <ColorFlash t={t} at={K.js2} color="#bcd3ff" peak={0.3} dur={0.18} />
      <ColorFlash t={t} at={K.js3} color="#ff2020" peak={0.42} dur={0.25} />
      <Vignette strength={0.84} />
      <Grain opacity={0.1} />
      {!inEnd && t < SEAM && <Captions t={t} tl={tl} hidden={['s11p1-open', 's11p1-hook', 's11p1-hook2', 's11p1-loop']} top={capTop} />}
      <S8HookOverlay
        t={t}
        hookEnd={K.hookEnd}
        popAt={K.pop}
        seam={SEAM}
        end={END}
        cta={K.cta}
        line1="आज रात… कोई तीन बार आपकी कुंडी खड़काए… तो खोलना मत।"
        line2Red="चाहे आवाज़ माँ की हो।"
        line1Size={84}
        top={380}
      />
      <S8TitleCard t={t} start={K.title} end={K.titleEnd} title="कुंडी मत खोलना" partLabel="PART 1" subLabel="तीसरी बार" counterLabel="कुंडी: 0/3" />
      {/* the count the viewer counts along: set up by Nani, popped big on every rattle, small in between */}
      {(() => {
        const pops: [number, number, string][] = [
          [s('s11p1-niyam').start, s('s11p1-niyam2').end, 'कुंडी · 0/3'],
          [K.k1, K.k1 + 2.6, 'कुंडी · 1/3'],
          [s('s11p1-k2').start, s('s11p1-k2').start + 2.6, 'कुंडी · 2/3'],
          [s('s11p1-k3').start, s('s11p1-k3').start + 3.0, 'कुंडी · 3/3'],
        ];
        const c = pops.find(([a0, b0]) => t >= a0 && t < b0);
        if (c) {
          const pop = Math.min(1, (t - c[0]) / 0.18);
          return <S8Pill label={c[2]} opacity={pop} top={340} red={!c[2].endsWith('0/3')} size={c[2].endsWith('3/3') ? 70 : 60} />;
        }
        if (count > 0 && t < K.black && !inEnd) return <S8Pill label={`🔴 कुंडी: ${count}/3`} opacity={1} red size={44} />;
        return null;
      })()}
      <S8EndCard t={t} cta={K.cta} seam={SEAM} nextPart={2} badge="🔴 कुंडी: 3/3" question="वो अंदर कब आया?" commentPrompt="आपके बगल में… अभी कौन सो रहा है?" />
      {!inEnd && t >= K.titleEnd && <S8Brand />}
      <SoundDesign />
    </AbsoluteFill>
  );
};
