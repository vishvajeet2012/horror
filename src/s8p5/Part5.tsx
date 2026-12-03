// नाख़ून मत काटना — PART 5 (CHAPTER 1 FINALE + CHAPTER 2 SEED) "बीसवाँ नाख़ून" (HauntedToons, Story 8)
// Frame 0 recap -> Hook -> PART 5 Title (19/20) -> Bound wrists at roaring chulha + Maa unbolting door ->
// JS1 10 crooked ash-grey clawed fingers wrapping doorpost + circling -> Maa unwraps nail-less healed scars ->
// TWIST BLACK CARD ("माँ 22 साल से… हर अमावस…") -> JS2 wrist lunge (19->20?) + pink thumb hooks potli into blue blaze ->
// JS3 the blue fire runs to her at the door, she drags herself out burning -> 19 -> 0 -> Nani's pinky re-blackens -> outside, one raised finger with the 1964 nail (never in the potli) ->
// Closing law + tied box -> Chapter 2 (Part 6) EndCard -> 0.6s Loop.
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S8P5.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { S8AmavasFinaleScene, S8EndBg, S8RecapScene } from '../lib/s8-scenes';
import {
  S8_RED_GLOW,
  S8Brand,
  S8Cue,
  S8EndCard,
  S8HookOverlay,
  s8MakeDuck,
  S8Pill,
  s8Prog,
  s8TextStyle,
  S8TitleCard,
  S8VoiceTracks,
  s8WordAt,
} from '../lib/s8-ui';

const typedData = tlData as TimelineData;
export const tl = makeTimeline(typedData);
const s = tl.seg;
const END = tl.duration;
const SEAM = s('s8p5-loop').start - 0.15; // S1P1 standard: frame-0 shot + far "…एक।" (count restarts) loop voice
// Mix fix (Dec 2026 audio_check: bed only ~4-6 dB under voice, STRICT is 8-16): every non-hit cue x0.7.
const baseDuck = s8MakeDuck(typedData);
const duck = (t: number) => baseDuck(t) * 0.7;

export const K = {
  recap: s('s8p5-recap').start,
  hook: s('s8p5-hook').start,
  hookEnd: s('s8p5-hook').end,
  pop: s8WordAt(tl, 's8p5-hook', 'आग', s('s8p5-hook').end - 1.5) - 0.05,
  title: s('s8p5-hook').end + 0.12,
  titleEnd: s('s8p5-nani-paaya').start - 0.2,
  bound: s('s8p5-nani-paaya').start - 0.2,
  doorCount: s('s8p5-unnees-door').start,
  maaDoor: s('s8p5-maa-andar').start - 0.2,
  js1: s('s8p5-maa-andar').end + 0.8,
  unnees: s('s8p5-unnees').start,
  maaLe: s('s8p5-maa-le').start - 0.2,
  unwrap: s('s8p5-maa-le').start + 1.2,
  twist: s('s8p5-twist').start - 0.4,
  // choir/rumble rise only after the twist + Nani's 'उँगली खींचने आती थी' line (no music on the twist lines)
  twistEnd: s('s8p5-khinch').end,
  ch2naniEnd: s('s8p5-ch2-nani').end,
  kyun: s('s8p5-kyun').start - 0.2,
  js2: s('s8p5-kyun').end + 0.6,
  angootha: s('s8p5-angootha').start - 0.2,
  potliFire: s('s8p5-lautey').start - 7.8,
  js3: s('s8p5-lautey').start - 3.6,
  lautey: s('s8p5-lautey').start - 0.2,
  maaBachi: s('s8p5-maa-bachi').start - 0.2,
  naniUngli: s('s8p5-nani-ungli').start - 0.2,
  ch2ash: s('s8p5-ch2-ash').start - 0.25,
  ch2nani: s('s8p5-ch2-nani').start - 0.2,
  bees20: s('s8p5-ch2-bees').start,
  js4: s('s8p5-ch2-bees').end + 0.02,
  black4: s('s8p5-ch2-bees').end + 0.42,
  hukm: s('s8p5-hukm').start - 0.2,
  endCard: s('s8p5-cta').start - 0.15,
  cta: s('s8p5-cta').start,
};

export const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t >= SEAM) return <S8RecapScene t={t - SEAM} part={5} />;
  if (t < K.hook) return <S8RecapScene t={t} part={5} />;
  if (t < K.js1) {
    return (
      <S8AmavasFinaleScene
        t={t}
        mode="bound-hearth"
        boltOpen={t >= K.maaDoor ? s8Prog(t, K.maaDoor, K.js1) : 0}
      />
    );
  }
  if (t < K.maaLe) {
    return <S8AmavasFinaleScene t={t} mode="frame-grip" progress={s8Prog(t, K.js1, K.maaLe)} />;
  }
  if (t < K.twist) {
    return <S8AmavasFinaleScene t={t} mode="unwrap-truth" progress={s8Prog(t, K.unwrap, K.twist)} />;
  }
  if (t < K.js2) {
    return <S8AmavasFinaleScene t={t} mode="twist-card" />;
  }
  if (t < K.js3) {
    return <S8AmavasFinaleScene t={t} mode="potli-fire" progress={s8Prog(t, K.js2, K.js3)} />;
  }
  if (t >= K.black4 && t < K.hukm) {
    return <rect width={1080} height={1920} fill="#010102" />;
  }
  if (t < K.endCard) {
    const bp =
      t < K.lautey + 1.2
        ? s8Prog(t, K.js3, K.lautey + 1.2) * 0.33
        : t < K.ch2ash
          ? 0.35 + s8Prog(t, K.lautey + 1.2, K.ch2ash) * 0.22
          : t < K.hukm
            ? 0.59 + s8Prog(t, K.ch2ash, K.js4) * 0.25
            : 0.86 + s8Prog(t, K.hukm, K.endCard) * 0.13;
    return <S8AmavasFinaleScene t={t} mode="burn-heal-end" progress={bp} />;
  }
  return <S8EndBg t={t} />;
};

export const SoundDesign: React.FC = () => {
  const F = 'soundeffect/foley/';
  const H = 'soundeffect/human/';
  const I = 'soundeffect/impacts/';
  const R = 'soundeffect/risers/';
  const SCARES = [K.js1, K.js2, K.js3, K.js4];
  const Cue: React.FC<Omit<React.ComponentProps<typeof S8Cue>, 'scares'>> = (p) => <S8Cue {...p} scares={SCARES} />;
  return (
    <>
      <S8VoiceTracks tlData={typedData} />
      <Cue src="sound/ambience/evil-storm-atmosphere.mp3" at={0} until={K.lautey + 1} vol={0.18} duck={duck} loop />
      <Cue src="sound/ambience/dark-room-tone.mp3" at={0} until={END} vol={0.18} duck={duck} loop />
      <Cue src="sound/drones/drone-terror-long-organ.mp3" at={K.title} until={K.js3 + 1.2} vol={0.15} duck={duck} loop />
      <Cue src="sound/music/tapis-score.mp3" at={K.title} until={K.js1 + 0.2} vol={0.36} duck={duck} loop fadeIn={0.4} fadeOut={0.4} />
      <Cue src="sound/music/torn-threads.mp3" at={K.js1} until={K.twist} vol={0.28} duck={duck} loop fadeIn={0.3} fadeOut={0.4} />
      <Cue src="sound/drones/horror-choir-transition.mp3" at={K.twistEnd + 1.5} until={K.twistEnd + 6.0} vol={0.52} duck={duck} fadeIn={0.2} />
      <Cue src="sound/music/delirium-drone.mp3" at={K.twistEnd + 0.4} until={K.lautey} vol={0.26} duck={duck} loop fadeIn={0.6} fadeOut={0.5} />
      <Cue src="sound/music/haunted-slow-orchestra.mp3" at={K.lautey} until={K.naniUngli + 0.3} vol={0.26} duck={duck} loop fadeIn={0.5} fadeOut={0.12} />
      <Cue src="sound/drones/horror-choir-transition.mp3" at={K.naniUngli} until={K.ch2naniEnd} vol={0.38} duck={duck} fadeIn={0.2} fadeOut={0.4} />
      <Cue src="sound/music/dark-shadows.mp3" at={K.naniUngli} until={K.ch2naniEnd} vol={0.28} duck={duck} loop fadeIn={0.25} fadeOut={0.3} />
      <Cue src="sound/music/dark-shadows.mp3" at={K.hukm} until={K.endCard} vol={0.22} duck={duck} loop fadeIn={0.6} fadeOut={0.5} />
      <Cue src={`${I}sub-boom.wav`} at={K.title} vol={0.58} duck={duck} />
      <Cue src={`${F}campfire-crackles.mp3`} at={K.bound} until={K.ch2ash} vol={0.48} duck={duck} loop />
      <Cue src={`${F}big-fire-flame-burning.mp3`} at={K.potliFire} until={K.lautey} vol={0.52} duck={duck} />

      {/* Three knocks on the back door -> "उन्नीस।" from behind it (voice journey far -> door -> around) */}
      {[0, 0.55, 1.1].map((o) => (
        <Cue key={`knock${o}`} src={`${F}knocking-wooden-door.mp3`} at={K.doorCount - 1.9 + o} until={K.doorCount - 1.9 + o + 0.4} vol={0.7} duck={duck} />
      ))}
      {/* Dogs whimper -> rope bind & Maa opening bolt */}
      <Cue src={`${F}dog-whimper-sad.mp3`} at={K.maaDoor - 1.1} until={K.js1 - 1.2} vol={0.34} duck={duck} fadeOut={0.25} />
      <Cue src={`${F}thread-pull.wav`} at={K.bound + 0.5} vol={0.62} duck={duck} />
      <Cue src={`${F}old-door-lock.mp3`} at={K.maaDoor} vol={0.78} duck={duck} />
      <Cue src={`${F}scary-wooden-door-opening.mp3`} at={K.maaDoor + 0.4} vol={0.72} duck={duck} />

      {/* JS1: 10 clawed fingers slam doorframe + circling whispers */}
      <Cue src={`${R}thriller-impact-swell.mp3`} at={K.js1 - 0.75} until={K.js1 + 0.04} vol={0.78} duck={duck} />
      <Cue src={`${F}knocking-wooden-door.mp3`} at={K.js1 - 0.35} until={K.js1} vol={0.65} duck={duck} />
      <Cue src={`${I}door-bang.wav`} at={K.js1} vol={1.0} duck={duck} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js1 + 0.03} vol={1.0} duck={duck} />
      <Cue src={`${F}bone-breaking-echo.mp3`} at={K.js1 + 0.08} vol={0.82} duck={duck} />
      <Cue src={`${I}sub-boom.wav`} at={K.js1} vol={1.0} duck={duck} />
      <Cue src={`${H}whispers.mp3`} at={K.unnees} until={K.maaLe} vol={0.34} duck={duck} />

      {/* Unwrapping Maa scar + Twist Black Card */}
      <Cue src={`${F}razai-drag.wav`} at={K.unwrap} until={K.twist} vol={0.48} duck={duck} />
      {/* S1P1 standard row 11: no choir/rumble on the twist line; they rise after it */}
      <Cue src={`${R}rumbling-swell.mp3`} at={K.twistEnd + 1.5} until={K.twistEnd + 3.0} vol={0.6} duck={duck} fadeOut={0.4} />
      <Cue src={`${I}suspense-cinematic-impact.mp3`} at={K.twist} vol={0.96} duck={duck} />

      {/* JS2: Wrist lunge + pink thumb hooks potli into roaring blue fire */}
      <Cue src={`${R}terror-sweep.mp3`} at={K.js2 - 0.55} until={K.js2 + 0.05} vol={0.72} duck={duck} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js2} vol={1.0} duck={duck} />
      <Cue src={`${I}sub-boom.wav`} at={K.js2} vol={1.0} duck={duck} />
      <Cue src={`${H}strong-breathing.mp3`} at={K.js2 + 0.25} until={K.potliFire} vol={0.5} duck={duck} />
      <Cue src={`${F}thread-pull.wav`} at={K.potliFire} vol={0.65} duck={duck} />
      <Cue src={`${R}fire-swoosh-burning.mp3`} at={K.potliFire + 0.2} until={K.potliFire + 1.6} vol={0.6} duck={duck} fadeOut={0.3} />

      {/* JS3: Ghost fire explosion shattering Nakhchuni -> calm hug -> 1964 Ash Seed -> EndCard */}
      <Cue src={`${R}ghost-fire-swoosh.mp3`} at={K.js3 - 0.15} vol={0.88} duck={duck} />
      <Cue src={`${I}fire-explosion.mp3`} at={K.js3} vol={1.0} duck={duck} />
      <Cue src={`${I}impact-thunder.mp3`} at={K.js3 + 0.02} vol={1.0} duck={duck} />
      <Cue src={`${I}sub-boom.wav`} at={K.js3} vol={1.0} duck={duck} />
      <Cue src={`${H}monster-scream.mp3`} at={K.js3 + 0.05} until={K.lautey} vol={0.9} duck={duck} fadeOut={0.45} />
      <Cue src="sound/ambience/crickets-night-nature.mp3" at={K.lautey} until={END} vol={0.2} duck={duck} loop fadeIn={0.8} />

      {/* Option 1 Imposing Climax: Nani pinky re-blackens -> 1964 unmelted nail -> Threshold broken -> JS4 "...बीस।" strike */}
      <Cue src="sound/drones/mystery-heartbeat-transition.mp3" at={K.naniUngli} until={K.js4} vol={0.26} duck={duck} fadeIn={0.25} />
      <Cue src={`${F}scissors-snip.wav`} at={K.naniUngli + 1.8} vol={0.72} duck={duck} />
      <Cue src={`${F}steel-clink.wav`} at={K.ch2ash + 0.35} vol={0.78} duck={duck} />
      <Cue src={`${F}nail-scratch.wav`} at={K.ch2nani + 4.2} until={K.ch2naniEnd} vol={0.46} duck={duck} />
      {/* S1P1 standard row 7: ~3s of only heartbeat before the count restarts */}
      <Cue src={`${R}thriller-impact-swell.mp3`} at={K.js4 - 0.3} until={K.js4 + 0.04} vol={0.68} duck={duck} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js4} vol={1.0} duck={duck} />
      <Cue src={`${I}sub-boom.wav`} at={K.js4} vol={1.0} duck={duck} />
      <Cue src={`${H}monster-scream.mp3`} at={K.js4 + 0.04} until={K.js4 + 0.65} vol={0.88} duck={duck} fadeOut={0.18} />
      <Cue src={`${H}tinnitus-ring.wav`} at={K.js4 + 0.25} until={K.hukm + 0.3} vol={0.35} duck={duck} fadeOut={0.4} />
      <Cue src={`${F}old-door-lock.mp3`} at={K.endCard - 0.2} vol={0.68} duck={duck} />
      <Cue src="sound/music/haunted-slow-orchestra.mp3" at={K.endCard} until={END} vol={0.38} duck={duck} fadeIn={0.7} fadeOut={0.6} />
    </>
  );
};

export const S8Part5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const hit1 = t >= K.js1 && t < K.js1 + 0.45;
  const hit2 = t >= K.js2 && t < K.js2 + 0.45;
  const hit3 = t >= K.js3 && t < K.js3 + 0.55;
  const hit4 = t >= K.js4 && t < K.js4 + 0.45;
  const shake = hit1 || hit2 || hit3 || hit4 ? 30 : 2;
  const camPush =
    t >= K.maaDoor && t < K.maaLe
      ? s8Prog(t, K.maaDoor, K.js1)
      : t >= K.angootha && t < K.lautey
        ? s8Prog(t, K.angootha, K.js3)
        : t >= K.ch2ash && t < K.hukm
          ? s8Prog(t, K.ch2ash, K.js4)
          : 0.1 + 0.08 * Math.sin(t * 0.5);
  const inEnd = t >= K.endCard && t < SEAM;
  const nailBadge =
    t >= K.js4
      ? '🔴 नाख़ून: 1/20 · गिनती फिर शुरू'
      : t >= K.ch2ash
        ? '🔴 चौंसठ वाला नाख़ून उसके पास'
        : t >= K.naniUngli
          ? '🔴 नानी की उँगली फिर काली!'
          : t >= K.lautey
            ? '✓ 19 गिरे · माँ 0/20'
            : t >= K.js2 && t < K.potliFire
              ? '🔴 नाख़ून: 19 → 20?'
              : '🔴 नाख़ून: 19/20';

  return (
    <AbsoluteFill style={{ background: '#030304' }}>
      <Flicker amount={t >= K.title && t < K.hukm ? 0.045 : 0}>
        <Camera progress={camPush} zoom={[1.01, 1.075]} shake={shake}>
          <AbsoluteFill style={{ filter: 'brightness(1.16) contrast(1.06)' }}>
            <svg width={1080} height={1920} viewBox="0 0 1080 1920">
              <Shot t={t} />
            </svg>
          </AbsoluteFill>
        </Camera>
      </Flicker>
      <ColorFlash t={t} at={K.js1} color="#ff2020" peak={0.34} dur={0.2} />
      <ColorFlash t={t} at={K.js2} color="#ff2020" peak={0.4} dur={0.2} />
      <ColorFlash t={t} at={K.js3} color="#3b8fff" peak={0.5} dur={0.28} />
      <ColorFlash t={t} at={K.js4} color="#ff2020" peak={0.48} dur={0.22} />
      <Vignette strength={0.85} />
      <Grain opacity={0.1} />

      {/* Finale Twist Black Card displayed >= 2.5s cleanly onscreen per AGENTS.md Finale Rule 7 */}
      {t >= K.twist && t < K.kyun && (
        <AbsoluteFill style={{ pointerEvents: 'none', justifyContent: 'center' }}>
          <div
            style={{
              ...s8TextStyle(64, '#ff6870', FONT.title),
              top: 720,
              textShadow: S8_RED_GLOW,
              opacity: interpolate(t, [K.twist, K.twist + 0.35, K.kyun - 0.35, K.kyun], [0, 1, 1, 0], clamp),
            }}
          >
            माँ 22 साल से… हर अमावस…
          </div>
          <div
            style={{
              ...s8TextStyle(48, '#f7ecd8', FONT.caption),
              top: 840,
              opacity: interpolate(t, [K.twist + 0.25, K.twist + 0.6, K.kyun - 0.35, K.kyun], [0, 1, 1, 0], clamp),
            }}
          >
            अपना एक नाख़ून देकर तुम्हें बचा रही थीं।
          </div>
        </AbsoluteFill>
      )}

      {!inEnd && t < SEAM && !(t >= K.black4 && t < K.hukm) && (
        <Captions t={t} tl={tl} hidden={['s8p5-hook', 's8p5-open', 's8p5-loop']} top={t < K.title ? 1280 : 1140} />
      )}
      <S8HookOverlay
        t={t}
        hookEnd={K.hookEnd}
        popAt={K.pop}
        seam={SEAM}
        end={END}
        cta={K.endCard}
        line1="आज रात नाख़ून कट जाएँ…"
        line2Red="तो गिनकर आग में डाल देना।"
        top={380}
      />
      <S8TitleCard
        t={t}
        start={K.title}
        end={K.titleEnd}
        partLabel="PART 5 · CHAPTER 1 FINALE"
        subLabel="बीसवाँ नाख़ून"
        counterLabel="🔴 नाख़ून: 19/20"
      />
      {!inEnd && t >= K.bound && t < K.black4 && (
        <S8Pill label={nailBadge} opacity={1} red={t < K.lautey || t >= K.naniUngli} />
      )}
      <S8EndCard
        t={t}
        cta={K.endCard}
        seam={SEAM}
        finale
        chapterNext
        nextPart={6}
        badge="🔴 नाख़ून: 1/20 · गिनती फिर शुरू"
        question="अब वो किसके नाख़ून गिन रही है?"
        commentPrompt="आपके घर में कटे नाख़ून कौन जलाता है? 👇"
      />
      {!inEnd && t >= K.bound && <S8Brand />}
      <SoundDesign />
    </AbsoluteFill>
  );
};
