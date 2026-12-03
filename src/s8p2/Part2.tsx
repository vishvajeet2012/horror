// नाख़ून मत काटना — PART 2 "काली उँगली" (HauntedToons, Story 8)
// Frame 0 recap -> Hook ("कोई काला तो नहीं?") -> PART 2 Title -> Graded Dark Sepia 1964 Flashback ->
// Blue Nail Fire + JS1 Fire Scream Explosion -> Bandaged Maa Clue -> Ceiling Hidden Dhabba ->
// Secret "दिया" Whisper -> Blackout Snips 2..4 -> JS2 Ceiling Drop "चार।" -> Door Cutter Misdirect ->
// JS3 Ash-Digging Silhouette Freeze ("…पाँच।") -> Whisper CTA + Part 3 EndCard -> 0.6s Loop.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S8P2.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { S8EndBg, S8FlashbackBurnAndDhabbaScene, S8RecapScene, S8TensionBeats } from '../lib/s8-scenes';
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
const SEAM = s('s8p2-loop').start - 0.15; // S1P1 standard: frame-0 shot + far "…एक।" loop voice
// Mix fix (Dec 2026 audio_check: bed 7.4 dB under voice, STRICT is 8-16): every non-hit cue x0.8.
const baseDuck = s8MakeDuck(typedData);
const duck = (t: number) => baseDuck(t) * 0.8;

export const K = {
  recap: s('s8p2-recap').start,
  recapEnd: s('s8p2-recap').end,
  hook: s('s8p2-hook').start,
  hookEnd: s('s8p2-hook').end,
  pop: s8WordAt(tl, 's8p2-hook', 'काला', s('s8p2-hook').end - 1.5) - 0.05,
  title: s('s8p2-hook').end + 0.12,
  titleEnd: s('s8p2-chaunsath').start - 0.2,
  sepia: s('s8p2-chaunsath').start - 0.2,
  haq: s('s8p2-haq').start - 0.2,
  burn: s('s8p2-jalaa').start - 0.2,
  js1: s('s8p2-jalaa').end + 2.8,
  maaBand: s('s8p2-ungli').start - 0.2,
  kundi: s('s8p2-kundi').start - 0.2,
  baandh: s('s8p2-baandh').start - 0.2,
  diya: s('s8p2-diya-n').start - 0.2,
  sleep: s('s8p2-socha').end + 0.2,
  snips: s('s8p2-socha').end + 1.4,
  neend: s('s8p2-neend').start - 0.2,
  js2: s('s8p2-chaar').start - 0.7,
  chaar: s('s8p2-chaar').start,
  darwaza: s('s8p2-darwaza').start - 0.2,
  raakh: s('s8p2-raakh').start - 0.2,
  js3: s('s8p2-paanch').start - 0.6,
  black: s('s8p2-paanch').end + 0.8,
  cta: s('s8p2-cta').start,
};

export const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t >= SEAM) return <S8RecapScene t={t - SEAM} part={2} />;
  if (t < K.hook) return <S8RecapScene t={t} part={2} />;
  if (t < K.haq) {
    return (
      <S8FlashbackBurnAndDhabbaScene
        t={t}
        mode="sepia1964"
        blueFlare={s8Prog(t, K.sepia + 3, K.haq)}
      />
    );
  }
  if (t < K.maaBand) {
    return (
      <S8FlashbackBurnAndDhabbaScene
        t={t}
        mode="chulha-burn"
        blueFlare={t >= K.js1 - 0.4 ? s8Prog(t, K.js1 - 0.4, K.maaBand) : 0.25}
      />
    );
  }
  if (t < K.kundi) {
    return (
      <S8FlashbackBurnAndDhabbaScene
        t={t}
        mode="maa-bandages"
        progress={s8Prog(t, K.maaBand + 2.2, K.kundi)}
      />
    );
  }
  if (t < K.darwaza) {
    const cutStage = t >= K.neend ? 4 : t >= K.snips + 2.6 ? 3 : t >= K.snips + 1.3 ? 2 : 1;
    return (
      <S8FlashbackBurnAndDhabbaScene
        t={t}
        mode="dhabba"
        progress={s8Prog(t, K.kundi, K.js2)}
        dropAmount={t >= K.js2 - 0.35 ? s8Prog(t, K.js2 - 0.35, K.chaar + 0.6) : 0}
        cutStage={cutStage}
      />
    );
  }
  if (t < K.raakh) {
    return <S8FlashbackBurnAndDhabbaScene t={t} mode="maa-misdirect" />;
  }
  if (t < K.black) {
    return (
      <S8FlashbackBurnAndDhabbaScene
        t={t}
        mode="raakh-cliff"
        progress={s8Prog(t, K.raakh, K.js3 + 1.1)}
      />
    );
  }
  if (t < K.cta) return <rect width={1080} height={1920} fill="#020204" />;
  return <S8EndBg t={t} />;
};

// Tension beats under the lore lines (Dec 2026 review: lecture stretch, add a scare beat every ~8 s)
const BEATS = [K.sepia + 4.6, K.haq + 0.8, s('s8p2-haq').end + 1.0];

export const SoundDesign: React.FC = () => {
  const F = 'soundeffect/foley/';
  const H = 'soundeffect/human/';
  const I = 'soundeffect/impacts/';
  const R = 'soundeffect/risers/';
  const SCARES = [K.js1, K.js2, K.js3];
  const Cue: React.FC<Omit<React.ComponentProps<typeof S8Cue>, 'scares'>> = (p) => <S8Cue {...p} scares={SCARES} />;
  return (
    <>
      <S8VoiceTracks tlData={typedData} />
      {BEATS.map((b) => (
        <Cue key={`tb${b}`} src={`${F}nail-scratch.wav`} at={b + 0.2} vol={0.6} duck={duck} />
      ))}
      <Cue src="sound/ambience/terror-night-ambiance.mp3" at={0} until={END} vol={0.18} duck={duck} loop />
      <Cue src="sound/drones/creepy-organ-drone.mp3" at={K.title} until={K.black} vol={0.15} duck={duck} loop />
      {/* Horror piano 1964 memory (snaps off on JS1) -> prowling horror strings -> heavy torn dread -> EndCard */}
      <Cue src="sound/music/piano-horror.mp3" at={K.title} until={K.js1} vol={0.46} duck={duck} loop fadeIn={0.4} fadeOut={0.05} />
      <Cue src="sound/music/dark-shadows.mp3" at={K.maaBand} until={K.neend} vol={0.28} duck={duck} loop fadeIn={0.8} fadeOut={0.3} />
      <Cue src="sound/music/torn-threads.mp3" at={K.darwaza} until={s('s8p2-raakh').end} vol={0.26} duck={duck} loop fadeIn={0.6} fadeOut={0.3} />
      <Cue src={`${I}sub-boom.wav`} at={K.title} vol={0.58} duck={duck} />
      <Cue src={`${F}campfire-crackles.mp3`} at={K.burn} until={K.maaBand} vol={0.52} duck={duck} loop />

      {/* JS1: Blue fire scream + fire explosion */}
      <Cue src={`${R}fire-swoosh-burning.mp3`} at={K.js1 - 0.4} until={K.js1 + 0.15} vol={0.78} duck={duck} />
      <Cue src={`${I}fire-explosion.mp3`} at={K.js1} vol={0.96} duck={duck} />
      <Cue src={`${H}creature-scream.mp3`} at={K.js1 - 0.02} until={K.js1 + 1.6} vol={0.9} duck={duck} fadeOut={0.35} />
      <Cue src={`${I}horror-impact.mp3`} at={K.js1} vol={1.0} duck={duck} />
      <Cue src={`${I}sub-boom.wav`} at={K.js1} vol={1.0} duck={duck} />
      <Cue src={`${H}fast-heartbeat.mp3`} at={K.maaBand} until={K.kundi} vol={0.38} duck={duck} loop />

      {/* Secret "दिया" whisper + red thread + blackout cuts 2..4 */}
      <Cue src={`${F}thread-pull.wav`} at={K.baandh} vol={0.62} duck={duck} />
      <Cue src={`${H}whispers.mp3`} at={K.diya} until={K.sleep} vol={0.34} duck={duck} />
      <Cue src={`${F}well-drip.wav`} at={K.kundi + 1} until={K.js2} vol={0.32} duck={duck} loop />
      {[0, 1.3, 2.6].map((off, i) => (
        <Cue key={i} src={`${F}scissors-snip.wav`} at={K.snips + off} vol={0.86} duck={duck} />
      ))}

      {/* JS2: Ceiling entity drop "चार" + doorway Maa with brass cutter */}
      <Cue src={`${R}horror-swish.mp3`} at={K.js2 - 0.35} until={K.js2 + 0.1} vol={0.68} duck={duck} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js2} vol={1.0} duck={duck} />
      <Cue src={`${I}sub-boom.wav`} at={K.js2} vol={1.0} duck={duck} />
      <Cue src={`${F}bone-breaking-echo.mp3`} at={K.js2 + 0.08} vol={0.82} duck={duck} />
      <Cue src={`${F}creaky-door-open.mp3`} at={K.darwaza} vol={0.62} duck={duck} />
      <Cue src={`${F}steel-clink.wav`} at={K.darwaza + 2.2} vol={0.58} duck={duck} />

      {/* JS3: Ash digging freeze "पाँच" (5th stealth cut on foot) */}
      <Cue src={`${F}soil-shift.wav`} at={K.raakh} until={K.js3} vol={0.52} duck={duck} />
      {/* 🤫 silent cliff (S1P1 standard rows 7/11): music already cut, only soil + one snip + sub hit */}
      <Cue src={`${F}scissors-snip.wav`} at={K.js3 - 0.05} vol={0.9} duck={duck} />
      <Cue src={`${I}sub-boom.wav`} at={K.js3} vol={1.0} duck={duck} />
      <Cue src={`${H}hollow-moan.wav`} at={K.js3 + 0.1} vol={0.76} duck={duck} />
      <Cue src="sound/music/haunted-slow-orchestra.mp3" at={K.black} until={END} vol={0.36} duck={duck} fadeIn={0.8} fadeOut={0.6} />
    </>
  );
};

export const S8Part2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const hit1 = t >= K.js1 && t < K.js1 + 0.45;
  const hit2 = t >= K.js2 && t < K.js2 + 0.45;
  const hit3 = t >= K.js3 && t < K.js3 + 0.45;
  const shake = hit1 || hit2 || hit3 ? 28 : 2;
  const camPush =
    t >= K.burn && t < K.maaBand
      ? s8Prog(t, K.burn, K.js1)
      : t >= K.kundi && t < K.darwaza
        ? s8Prog(t, K.kundi, K.js2)
        : t >= K.raakh && t < K.black
          ? s8Prog(t, K.raakh, K.js3 + 0.8)
          : 0.1 + 0.08 * Math.sin(t * 0.5);
  const inSepia = t >= K.sepia && t < K.haq;
  const inEnd = t >= K.cta && t < SEAM;
  const nailBadge = t >= K.js3 ? '🔴 नाख़ून: 5/20' : t >= K.chaar ? '🔴 नाख़ून: 4/20' : 'नाख़ून: 1/20';

  return (
    <AbsoluteFill style={{ background: '#030304' }}>
      <Flicker amount={t >= K.title && t < K.cta ? 0.045 : 0}>
        <Camera progress={camPush} zoom={[1.01, 1.075]} shake={shake}>
          {/* AGENTS.md Rule 12: Bright 1964 scene strictly graded <= 0.68 brightness / <= 0.65 saturate */}
          <AbsoluteFill
            style={{
              filter: inSepia
                ? 'sepia(0.55) brightness(0.66) saturate(0.65) contrast(1.08)'
                : 'brightness(1.16) contrast(1.06)',
            }}
          >
            <svg width={1080} height={1920} viewBox="0 0 1080 1920">
              <Shot t={t} />
              <S8TensionBeats t={t} at={BEATS} />
            </svg>
          </AbsoluteFill>
        </Camera>
      </Flicker>
      <ColorFlash t={t} at={K.js1} color="#3b8fff" peak={0.42} dur={0.22} />
      <ColorFlash t={t} at={K.js2} color="#ff2020" peak={0.38} dur={0.2} />
      <ColorFlash t={t} at={K.js3} color="#ff2020" peak={0.4} dur={0.22} />
      <Vignette strength={0.85} />
      <Grain opacity={0.1} />
      {!inEnd && t < SEAM && (
        <Captions t={t} tl={tl} hidden={['s8p2-hook', 's8p2-open', 's8p2-loop']} top={t < K.title ? 1280 : t >= K.raakh ? 950 : 1140} />
      )}
      <S8HookOverlay
        t={t}
        hookEnd={K.hookEnd}
        popAt={K.pop}
        seam={SEAM}
        end={END}
        cta={K.cta}
        line1="आज रात सोने से पहले… नाख़ून देख लेना।"
        line2Red="कोई काला तो नहीं?"
        top={380}
      />
      <S8TitleCard
        t={t}
        start={K.title}
        end={K.titleEnd}
        partLabel="PART 2"
        subLabel="काली उँगली"
        counterLabel="🔴 नाख़ून: 1/20"
      />
      {!inEnd && t >= K.sepia && t < K.black && (
        <S8Pill label={nailBadge} opacity={1} red={t >= K.chaar} />
      )}
      <S8EndCard
        t={t}
        cta={K.cta}
        seam={SEAM}
        nextPart={3}
        badge="🔴 नाख़ून: 5/20"
        question="वो नाख़ून ले जाकर… रखती कहाँ है?"
        commentPrompt="माँ villain है? हाँ या ना 👇"
      />
      {!inEnd && t >= K.sepia && <S8Brand />}
      <SoundDesign />
    </AbsoluteFill>
  );
};

