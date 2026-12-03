// नाख़ून मत काटना — PART 3 "पोटली" (HauntedToons, Story 8)
// Frame 0 recap -> Hook ("छत से टक-टक सुनाई दे… तो ऊपर मत जाना") -> PART 3 Title (नाख़ून 5/20) ->
// 2 AM Tak-Tak ceiling + straw loft ladder climb -> JS1 100 swaying red-thread nail bells + henna wall nails + potli ->
// JS2 falling shattering lantern in void + blind counting 5..11 + hay drop -> Empty Maa cot ->
// JS3 misty field kneeling Maa ("ले…") + 2x towering Nakhchuni rising behind -> Whisper CTA + Part 4 EndCard -> 0.6s Loop.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S8P3.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { S8AtariBellsAndFieldScene, S8EndBg, S8FlashbackBurnAndDhabbaScene, S8RecapScene } from '../lib/s8-scenes';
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
const SEAM = s('s8p3-loop').start - 0.15; // S1P1 standard: frame-0 shot + far "…पाँच।" loop voice
const duck = s8MakeDuck(typedData);

export const K = {
  recap: s('s8p3-recap').start,
  hook: s('s8p3-hook').start,
  hookEnd: s('s8p3-hook').end,
  pop: s8WordAt(tl, 's8p3-hook', 'ऊपर', s('s8p3-hook').end - 1.5) - 0.05,
  title: s('s8p3-hook').end + 0.12,
  titleEnd: s('s8p3-nani').start - 0.2,
  nani: s('s8p3-nani').start - 0.2,
  chaar: s('s8p3-chaar').start - 0.2,
  takatak: s('s8p3-takatak').start - 0.2,
  seedhi: s('s8p3-seedhi').start - 0.2,
  js1: s('s8p3-seedhi').end + 4.8,
  deewar: s('s8p3-deewar').start - 0.2,
  potli: s('s8p3-potli').start - 0.2,
  phenk: s('s8p3-phenk').start - 0.2,
  js2: s('s8p3-phenk').end + 1.8,
  blindCount: s('s8p3-phenk').end + 4.4,
  ginti: s('s8p3-ginti').start - 0.2,
  phir: s('s8p3-phir').start - 0.2,
  khaali: s('s8p3-khaali').start - 0.2,
  le: s('s8p3-le').start - 0.2,
  doorCount: s('s8p3-paanch-door').start,
  leEnd: s('s8p3-le').end,
  js3: s('s8p3-le').end + 3.2,
  black: s('s8p3-le').end + 5.0,
  cta: s('s8p3-cta').start,
};

export const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t >= SEAM) return <S8RecapScene t={t - SEAM} part={3} />;
  if (t < K.hook) return <S8RecapScene t={t} part={3} />;
  if (t < K.takatak) {
    return <S8FlashbackBurnAndDhabbaScene t={t} mode="dhabba" progress={0.45} cutStage={4} />;
  }
  if (t < K.js1) {
    return <S8AtariBellsAndFieldScene t={t} mode="atari-climb" progress={s8Prog(t, K.seedhi, K.js1)} />;
  }
  if (t < K.js2) {
    return <S8AtariBellsAndFieldScene t={t} mode="bells-wall" progress={s8Prog(t, K.js1, K.phenk)} />;
  }
  if (t < K.phir) {
    const cutNum = 5 + Math.floor(s8Prog(t, K.blindCount, K.ginti + 1.2) * 7);
    return (
      <S8AtariBellsAndFieldScene
        t={t}
        mode="blind-fall"
        progress={s8Prog(t, K.js2, K.ginti)}
        cutCount={cutNum}
      />
    );
  }
  if (t < K.khaali) {
    return <S8AtariBellsAndFieldScene t={t} mode="hay-fall" progress={s8Prog(t, K.phir, K.khaali)} />;
  }
  if (t < K.black) {
    return <S8AtariBellsAndFieldScene t={t} mode="field-cliff" progress={s8Prog(t, K.le, K.js3 + 1.4)} />;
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
  const blindCuts = Array.from({ length: 6 }, (_, i) => K.blindCount + i * 0.92);

  return (
    <>
      <S8VoiceTracks tlData={typedData} />
      <Cue src="sound/ambience/scary-woods-night.mp3" at={0} until={END} vol={0.18} duck={duck} loop />
      <Cue src="sound/drones/drone-terror-ambience.mp3" at={K.title} until={K.black} vol={0.15} duck={duck} loop />
      <Cue src="sound/music/fright-night.mp3" at={K.title} until={K.js1} vol={0.44} duck={duck} loop fadeIn={0.4} fadeOut={0.4} />
      <Cue src="sound/music/delirium-drone.mp3" at={K.js1} until={K.js2} vol={0.26} duck={duck} loop fadeIn={0.5} fadeOut={0.6} />
      <Cue src="sound/music/xanthos-drone.mp3" at={K.phir} until={K.le + 0.4} vol={0.28} duck={duck} loop fadeIn={0.6} fadeOut={0.3} />
      <Cue src="sound/drones/horror-choir-transition.mp3" at={K.khaali} until={K.le + 0.4} vol={0.55} duck={duck} fadeIn={0.2} fadeOut={0.3} />
      <Cue src={`${I}sub-boom.wav`} at={K.title} vol={0.58} duck={duck} />

      {/* 2 AM roof scratch "टक-टक" & ladder climb */}
      <Cue src={`${F}wood-tak.wav`} at={K.takatak} until={K.doorCount - 0.3} vol={0.62} duck={duck} loop />
      <Cue src={`${F}nail-scratch.wav`} at={K.takatak + 2.4} until={K.doorCount - 0.3} vol={0.48} duck={duck} />
      <Cue src={`${F}creaky-wood.mp3`} at={K.seedhi} until={K.js1} vol={0.56} duck={duck} />
      <Cue src={`${F}old-door-lock.mp3`} at={K.seedhi + 2.2} vol={0.68} duck={duck} />

      {/* JS1: 100 swaying red-thread nail bells clinking + henna nails + evil cackle */}
      <Cue src={`${F}ghunghroo-chhan.wav`} at={K.js1 - 0.05} vol={0.88} duck={duck} />
      <Cue src="sound/ambience/ghunghroo-dance-above.wav" at={K.js1} until={K.phenk} vol={0.26} duck={duck} loop />
      <Cue src={`${I}glass-hit-suspense.mp3`} at={K.js1} vol={0.96} duck={duck} />
      <Cue src={`${I}sub-boom.wav`} at={K.js1} vol={1.0} duck={duck} />
      <Cue src={`${F}steel-clink.wav`} at={K.deewar + 0.6} vol={0.65} duck={duck} />
      <Cue src={`${H}chudail-hansi.mp3`} at={K.potli + 3.2} until={K.phenk} vol={0.24} duck={duck} fadeOut={0.6} />

      {/* JS2: Falling shattering lantern + blind cutting 6..11 + bone crunch + hay impact */}
      <Cue src={`${G}glass-crack.wav`} at={K.js2} vol={0.96} duck={duck} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js2} vol={1.0} duck={duck} />
      <Cue src={`${I}big-cinematic-impact.mp3`} at={K.js2 + 0.06} vol={0.94} duck={duck} />
      <Cue src={`${I}sub-boom.wav`} at={K.js2} vol={1.0} duck={duck} />
      {blindCuts.map((ct, idx) => (
        <Cue key={idx} src={`${F}scissors-snip.wav`} at={ct} vol={0.82 + idx * 0.02} duck={duck} />
      ))}
      <Cue src={`${F}blood-gore-splash.mp3`} at={K.ginti - 0.6} vol={0.68} duck={duck} />
      <Cue src={`${H}single-heartbeat.mp3`} at={K.blindCount + 1.2} vol={0.65} duck={duck} />
      <Cue src={`${F}earth-thud.wav`} at={K.ginti + 1.5} vol={0.85} duck={duck} />

      {/* JS3: Field dogs howling + Maa "ले…" + 2x Nakhchuni rise + epic impact */}
      <Cue src={`${F}dogs-howling-chorus.mp3`} at={K.khaali} until={K.le + 0.6} vol={0.24} duck={duck} fadeOut={0.4} />
      {/* S1P1 standard row 7: ~3s silence weapon after "ले…" (wind + heartbeat only) */}
      <Cue src={`${H}slow-heartbeat.mp3`} at={K.leEnd + 0.3} until={K.js3 - 0.1} vol={0.5} duck={duck} loop />
      <Cue src={`${R}thriller-impact-swell.mp3`} at={K.js3 - 0.8} until={K.js3 + 0.05} vol={0.78} duck={duck} />
      <Cue src={`${I}hard-horror-hit.mp3`} at={K.js3} vol={1.0} duck={duck} />
      <Cue src={`${I}epic-whoosh-impact.mp3`} at={K.js3 + 0.04} vol={0.95} duck={duck} />
      <Cue src={`${I}sub-boom.wav`} at={K.js3} vol={1.0} duck={duck} />
      <Cue src={`${H}chudail-hansi.mp3`} at={K.js3 + 0.15} until={K.black} vol={0.72} duck={duck} fadeOut={0.4} />
      <Cue src="sound/music/haunted-slow-orchestra.mp3" at={K.black} until={END} vol={0.36} duck={duck} fadeIn={0.8} fadeOut={0.6} />
    </>
  );
};

export const S8Part3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const hit1 = t >= K.js1 && t < K.js1 + 0.45;
  const hit2 = t >= K.js2 && t < K.js2 + 0.45;
  const hit3 = t >= K.js3 && t < K.js3 + 0.45;
  const shake = hit1 || hit2 || hit3 ? 28 : 2;
  const camPush =
    t >= K.seedhi && t < K.js1 + 0.5
      ? s8Prog(t, K.seedhi, K.js1)
      : t >= K.phenk && t < K.phir
        ? s8Prog(t, K.phenk, K.js2)
        : t >= K.khaali && t < K.black
          ? s8Prog(t, K.khaali, K.js3 + 1.0)
          : 0.1 + 0.08 * Math.sin(t * 0.5);
  const inEnd = t >= K.cta && t < SEAM;
  const nailCount =
    t >= K.ginti
      ? '🔴 नाख़ून: 11/20'
      : t >= K.blindCount
        ? `🔴 नाख़ून: ${Math.min(11, 6 + Math.floor(s8Prog(t, K.blindCount, K.ginti) * 6))}/20`
        : '🔴 नाख़ून: 5/20';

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
      <ColorFlash t={t} at={K.js1} color="#ff2020" peak={0.35} dur={0.2} />
      <ColorFlash t={t} at={K.js2} color="#ffffff" peak={0.4} dur={0.18} />
      <ColorFlash t={t} at={K.js3} color="#ff2020" peak={0.38} dur={0.22} />
      <Vignette strength={0.85} />
      <Grain opacity={0.1} />
      {!inEnd && t < SEAM && (
        <Captions t={t} tl={tl} hidden={['s8p3-hook', 's8p3-open', 's8p3-loop']} top={t < K.title ? 1280 : 1140} />
      )}
      <S8HookOverlay
        t={t}
        hookEnd={K.hookEnd}
        popAt={K.pop}
        seam={SEAM}
        end={END}
        cta={K.cta}
        line1="रात में छत से टक-टक सुनाई दे…"
        line2Red="तो ऊपर मत जाना।"
        top={380}
      />
      <S8TitleCard
        t={t}
        start={K.title}
        end={K.titleEnd}
        partLabel="PART 3"
        subLabel="पोटली"
        counterLabel="🔴 नाख़ून: 5/20"
      />
      {!inEnd && t >= K.nani && t < K.black && (
        <S8Pill label={nailCount} opacity={1} red={t >= K.blindCount} />
      )}
      <S8EndCard
        t={t}
        cta={K.cta}
        seam={SEAM}
        nextPart={4}
        badge="🔴 नाख़ून: 11/20"
        question="माँ खेत में किससे बोलीं — “ले…”?"
        commentPrompt="क्या आपके घर में रात को नाख़ून काटना मना है? 👇"
      />
      {!inEnd && t >= K.nani && <S8Brand />}
      <SoundDesign />
    </AbsoluteFill>
  );
};

