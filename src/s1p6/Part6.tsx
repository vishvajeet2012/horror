// Story 1, Chapter 2 "बरसी", Part 6. Script: story1/scriptStory/chapter2/part06-script.md.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S1P6.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import {
  AnswerShot, beats, Call1Shot, Call2Shot, Call3Shot, ChupShot, CliffShot, CtaShot, HookShot, Js2Shot, Js3Shot, KiranShot,
  RahatShot, RecapShot, SaansShot, TapeShot, ThehravShot, W303Shot, type ShotProps,
} from './shots';

export const tl = makeTimeline(tlData as TimelineData);
export const B = beats(tl);
const seg = (id: string) => tl.seg(id);

export const T = {
  hookPop: tl.word('p6-hook', 'तो') - 0.1,
  hookEnd: seg('p6-hook-2').end,
  recap: tl.scene('recap').start,
  recapCut: seg('p6-recap-cry').start - 0.3,
  title: tl.scene('tape').start,
  tapeOn: seg('p6-nani-1').start - 0.6,
  niyam: seg('p6-nani-1').start,
  niyamEnd: seg('p6-nani-1').end,
  pahli: seg('p6-nani-2').start,
  tapeOff: seg('p6-nani-2').end - 0.5,
  w303: tl.scene('w303').start,
  saansFx: tl.scene('saans').start + 0.4,
  call2: seg('p6-call2').start,
  call3: seg('p6-call3').start,
  hold: seg('p6-tark').end,
  answer: seg('p6-answer').start,
  sigh: seg('p6-answer').end + 0.9,
  cliff: tl.scene('cliff').start,
  kiran: seg('p6-kiran').start,
  yaadein: seg('p6-yaadein').start,
  notAaru: tl.word('p6-yaadein', 'यादें') - 0.1,
  raat: tl.word('p6-yaadein', 'तीन') - 0.1,
  cta: tl.scene('cta').start,
  loop: seg('p6-loop-call').start,
  end: tl.duration,
};

const TOP = 300, LOW = 1500;
const SHOTS: { scenes: string[]; C: React.FC<ShotProps>; fadeIn?: number; fadeOut?: number; captionTop?: number }[] = [
  { scenes: ['hook'], C: HookShot, fadeIn: 0, captionTop: LOW },
  { scenes: ['recap'], C: RecapShot, fadeIn: 0.15, captionTop: LOW },
  { scenes: ['tape'], C: TapeShot, captionTop: LOW },
  { scenes: ['w303'], C: W303Shot, captionTop: TOP },
  { scenes: ['call1'], C: Call1Shot, fadeIn: 0.2, captionTop: LOW },
  { scenes: ['chup'], C: ChupShot, captionTop: LOW },
  { scenes: ['saans'], C: SaansShot, fadeIn: 0.5, captionTop: LOW },
  { scenes: ['call2'], C: Call2Shot, captionTop: LOW },
  { scenes: ['js2'], C: Js2Shot, fadeIn: 0, captionTop: LOW },
  { scenes: ['thehrav'], C: ThehravShot, captionTop: LOW },
  { scenes: ['call3'], C: Call3Shot, fadeIn: 0.5, captionTop: LOW },
  { scenes: ['answer'], C: AnswerShot, fadeIn: 0, captionTop: LOW },
  { scenes: ['rahat'], C: RahatShot, fadeOut: 0, captionTop: LOW },
  { scenes: ['js3'], C: Js3Shot, fadeIn: 0, captionTop: LOW },
  { scenes: ['cliff'], C: CliffShot, captionTop: TOP },
  { scenes: ['kiran'], C: KiranShot, fadeIn: 0, captionTop: TOP },
  { scenes: ['cta'], C: CtaShot, fadeIn: 0.3, fadeOut: 0, captionTop: 1600 },
];
export const RANGES = SHOTS.map((s) => ({ ...s, start: tl.scene(s.scenes[0]).start, end: tl.scene(s.scenes[s.scenes.length - 1]).end }));

// ---------- Sound ----------

const duck = (t: number) => {
  let d = 1;
  for (const s of tl.segments) d = Math.min(d, interpolate(t, [s.start - 0.15, s.start, s.end, s.end + 0.3], [1, 0.5, 0.5, 1], clamp));
  return d;
};
// Silences that make the beats land.
const hush = (t: number) =>
  Math.min(
    interpolate(t, [B.js1 - 1.6, B.js1 - 1.4, B.js1 + 0.3, B.js1 + 1.5], [1, 0.02, 0.02, 1], clamp),
    interpolate(t, [B.js2 - 1.0, B.js2 - 0.8, B.js2 + 1.0, B.js2 + 2.0], [1, 0.05, 0.05, 1], clamp),
    interpolate(t, [T.hold, T.hold + 0.3, T.answer, T.answer + 0.4], [1, 0.02, 0.02, 1], clamp),
    interpolate(t, [B.js3 - 1.0, B.js3 - 0.9, B.js3 + 1.1, B.js3 + 2.2], [1, 0.0, 0.03, 1], clamp),
  );

const Cue: React.FC<{
  src: string; at: number; until?: number; vol?: number; fadeIn?: number; fadeOut?: number; loop?: boolean; bed?: boolean;
}> = ({ src, at, until, vol = 1, fadeIn = 0, fadeOut = 0, loop, bed }) => {
  const { fps } = useVideoConfig();
  const start = Math.max(0, at);
  const dur = until !== undefined ? Math.max(1, Math.round((until - start) * fps)) : undefined;
  const volume = (f: number) => {
    const local = f / fps, tAbs = start + local;
    let v = vol;
    if (bed) v *= duck(tAbs) * hush(tAbs);
    if (fadeIn > 0) v *= Math.min(1, local / fadeIn);
    if (fadeOut > 0 && until !== undefined) v *= Math.min(1, Math.max(0, (until - tAbs) / fadeOut));
    return Math.max(0, Math.min(1, v));
  };
  return (
    <Sequence from={Math.round(start * fps)} durationInFrames={dur} layout="none" name={src.split('/').pop()}>
      <Html5Audio src={staticFile(src)} volume={volume} loop={loop} />
    </Sequence>
  );
};

export const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {tl.segments.map((s) => (
        <Sequence key={s.id} from={Math.round(s.start * fps)} durationInFrames={Math.ceil(s.fileDuration * fps) + 3} layout="none" name={s.id}>
          <Html5Audio src={staticFile(s.file)} />
        </Sequence>
      ))}

      {/* Beds: fog wind and the diya. No crickets at frame 0 or at the loop seam. */}
      <Cue bed src="sound/ambience/scary-wind.mp3" at={0} until={T.end} vol={0.16} loop />
      <Cue bed src="soundeffect/foley/diya-flame-flutter.wav" at={0} until={T.recap} vol={0.3} loop />
      <Cue bed src="soundeffect/foley/diya-flame-flutter.wav" at={T.end - 0.8} until={T.end} vol={0.3} loop />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={T.w303} until={T.cta} vol={0.3} fadeIn={2} fadeOut={1} loop />
      {/* Story 1 Part 1's sound palette: room tone + terror drone at the open, the slow orchestra only under Nani's rule
          (cut hard when the tape is chewed), the organ drone growing from the second call, terror-night after JS3. */}
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={0} until={T.cta} vol={0.14} fadeIn={0.4} loop />
      <Cue bed src="sound/drones/drone-terror-ambience.mp3" at={0.2} until={T.title + 0.3} vol={0.24} fadeIn={2} fadeOut={0.3} />
      <Cue bed src="sound/music/haunted-slow-orchestra.mp3" at={T.niyam - 0.4} until={T.tapeOff + 0.25} vol={0.3} fadeIn={1.2} />
      <Cue bed src="sound/drones/creepy-organ-drone.mp3" at={T.call2} until={T.cta} vol={0.16} fadeIn={3} fadeOut={0.8} loop />
      <Cue bed src="sound/ambience/terror-night-ambiance.mp3" at={B.js3 + 1.2} until={T.cta} vol={0.2} fadeIn={1} fadeOut={0.8} />
      {/* Crickets come in under the tape and stop dead at 3:03. They never return in this part. */}
      <Cue bed src="sound/ambience/crickets-night-nature.mp3" at={T.tapeOn} until={T.w303 + 0.35} vol={0.22} fadeIn={3} loop />

      {/* Recap, title */}
      <Cue src="soundeffect/foley/creaky-door-open.mp3" at={T.recap + 0.95} until={T.recapCut + 0.2} vol={0.4} fadeOut={0.3} />
      <Cue src="soundeffect/risers/horror-swish.mp3" at={T.recapCut - 0.3} vol={0.35} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={T.title} vol={0.7} />
      <Cue src="soundeffect/foley/well-drip.wav" at={T.title + 0.1} vol={0.35} />

      {/* Tape */}
      <Cue src="soundeffect/foley/cassette-player.mp3" at={T.tapeOn - 0.3} vol={0.5} />
      <Cue src="soundeffect/glitch/tape-hiss.wav" at={T.tapeOn} until={T.tapeOff + 0.3} vol={0.12} loop />
      <Cue src="soundeffect/foley/tape-stop.wav" at={T.tapeOff + 0.2} vol={0.55} />

      {/* JS1: the first call; sub-hit, ear ring */}
      <Cue src="soundeffect/impacts/sub-boom.wav" at={B.js1 + 0.05} vol={0.7} />
      <Cue src="soundeffect/risers/flame-out-swoosh.mp3" at={B.js1} vol={0.3} />
      <Cue src="soundeffect/human/tinnitus-ring.wav" at={B.js1 + 0.5} vol={0.09} />

      {/* Sound-only scare: a wet breath behind the left ear, then one cold drop */}
      <Cue src="soundeffect/human/creature-breath.mp3" at={T.saansFx} until={T.saansFx + 2.4} vol={0.5} fadeOut={0.4} />
      <Cue src="soundeffect/foley/well-drip.wav" at={T.saansFx + 2.5} vol={0.9} />

      {/* JS2: the plank */}
      <Cue src="soundeffect/human/strong-breathing.mp3" at={B.js2 - 1.0} until={B.js2} vol={0.3} />
      <Cue src="soundeffect/foley/wood-hit.mp3" at={B.js2} vol={1} />
      <Cue src="soundeffect/impacts/door-bang.wav" at={B.js2} vol={0.9} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={B.js2} vol={0.9} />
      <Cue src="soundeffect/foley/water-splash.mp3" at={B.js2 + 0.03} vol={0.9} />
      <Cue src="soundeffect/foley/well-drip.wav" at={B.js2 + 2.6} vol={0.5} />
      <Cue src="soundeffect/foley/well-drip.wav" at={B.js2 + 6.2} vol={0.4} />

      {/* Third call, the hold, the answer */}
      <Cue src="soundeffect/human/slow-heartbeat.mp3" at={T.hold + 0.1} until={T.answer} vol={0.75} fadeOut={0.2} loop />
      <Cue src="soundeffect/human/child-breath.wav" at={T.sigh} vol={0.6} />

      {/* JS3: the lantern */}
      <Cue src="soundeffect/human/creature-scream.mp3" at={B.js3} until={B.js3 + 0.9} vol={0.8} fadeOut={0.2} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={B.js3} vol={1} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={B.js3 + 0.02} vol={0.6} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={B.js3 + 0.5} vol={0.5} />
      <Cue src="soundeffect/human/tinnitus-ring.wav" at={B.js3 + 0.6} vol={0.1} />

      {/* Cliffhanger: nails on stone; the last stroke under her finger */}
      <Cue src="soundeffect/foley/nail-scratch.wav" at={B.scratch} vol={0.7} />
      <Cue src="soundeffect/foley/nail-scratch.wav" at={B.scratch + 2.4} vol={0.6} />
      <Cue src="soundeffect/foley/nail-scratch.wav" at={seg('p6-naam').end + 0.3} vol={0.6} />
      <Cue src="soundeffect/foley/nail-scratch.wav" at={B.touch - 0.05} vol={1} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={B.touch} vol={0.8} />
      <Cue src="soundeffect/foley/well-drip.wav" at={seg('p6-yaadein').end + 0.2} vol={0.6} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={T.raat} vol={0.45} />
    </>
  );
};

// ---------- On-screen text ----------

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 28px rgba(0,0,0,0.95)';
const RED = '#E0242E';
const text = (size: number, color = '#F4F4F4', font = FONT.caption): React.CSSProperties => ({
  position: 'absolute', left: 60, width: 960, textAlign: 'center', fontFamily: font, fontWeight: 800,
  fontSize: size, lineHeight: 1.25, color, textShadow: OUTLINE,
});
const Pill: React.FC<{ top: number; opacity: number; red?: boolean; children: React.ReactNode; size?: number }> = ({ top, opacity, red, children, size = 44 }) => (
  <div style={{ position: 'absolute', top, width: 1080, display: 'flex', justifyContent: 'center', opacity }}>
    <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: size, color: '#fff', padding: '8px 30px', borderRadius: 16, border: `3px solid ${red ? RED : '#8a8f9c'}`, background: red ? 'rgba(120,12,18,0.6)' : 'rgba(0,0,0,0.6)', textShadow: OUTLINE }}>{children}</div>
  </div>
);
const fade = (t: number, a: number, b: number, f = 0.25) => interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const frame = useCurrentFrame();
  const els: React.ReactNode[] = [];

  // Hook, from frame 0
  if (t < T.hookEnd + 0.2) {
    const out = interpolate(t, [seg('p6-hook').end + 0.3, seg('p6-hook').end + 0.7], [1, 0], clamp);
    const pop = interpolate(t, [T.hookPop, T.hookPop + 0.12], [0, 1], clamp);
    if (out > 0) {
      els.push(
        <div key="hp" style={{ ...text(34, '#bfc6d6'), top: 330, opacity: 0.8 * out, fontWeight: 400 }}>🎧 हेडफ़ोन लगाकर सुनें</div>,
        <div key="hook" style={{ ...text(92), top: 420, opacity: out }}>
          आज रात… कोई मरा हुआ<br />अपना… आपको पुकारे…
          <div style={{ fontSize: 96, color: RED, opacity: pop, transform: `scale(${0.9 + pop * 0.1})`, textShadow: `0 0 30px rgba(224,36,46,0.7), ${OUTLINE}` }}>…तो जवाब मत देना।</div>
        </div>,
      );
    }
  }

  // "पिछले चैप्टर में…" + two chips
  if (t >= T.recap && t < T.title) {
    els.push(<div key="pc" style={{ ...text(40, '#cfc8bb'), top: 300, fontWeight: 400, letterSpacing: 2, opacity: 0.9 }}>पिछले चैप्टर में…</div>);
    const first = t < T.recapCut;
    els.push(
      <Pill key="chip" top={1380} opacity={first ? fade(t, T.recap, T.recapCut, 0.15) : fade(t, T.recapCut, T.title, 0.15)} size={40}>
        {first ? 'पिछले साल… आरू ने तीसरी पुकार का जवाब दिया' : '…और तीसरी रात कुआँ उसे ले गया'}
      </Pill>,
    );
  }

  // Title over the tape shot: the starting count
  if (t >= T.title && t < T.title + 1.5) {
    const op = fade(t, T.title, T.title + 1.5, 0.15);
    const g = t - T.title < 0.35 ? (random(`tg${frame}`) - 0.5) * 30 : 0;
    els.push(
      <AbsoluteFill key="title" style={{ background: 'rgba(0,0,0,0.55)', opacity: op }}>
        <div style={{ ...text(150, '#f3efe6', FONT.title), top: 560, fontWeight: 400, textShadow: `${g}px 0 0 rgba(224,36,46,0.9), ${-g}px 0 0 rgba(60,200,255,0.6), 0 0 40px rgba(179,18,27,0.8)` }}>जवाब मत देना</div>
        <div style={{ ...text(64, RED), top: 770, letterSpacing: 3 }}>चैप्टर 2: बरसी</div>
        <div style={{ ...text(48, '#c9c2b5'), top: 880, fontWeight: 400, letterSpacing: 4 }}>PART 6</div>
        <Pill top={980} opacity={1}>बरसी की रात · पुकार 0/3</Pill>
      </AbsoluteFill>,
    );
  }

  // Tape pills
  if (t >= T.niyam && t < T.niyamEnd + 0.6) els.push(<Pill key="ny" top={300} opacity={fade(t, T.niyam, T.niyamEnd + 0.6)} red size={40}>नियम: बरसी की रात = तीसरी पुकार भी</Pill>);
  if (t >= T.pahli && t < T.w303) els.push(<Pill key="pn" top={300} opacity={fade(t, T.pahli, T.w303)} size={42}>पहली का नाम: _ _ _</Pill>);

  // 3:03
  if (t >= T.w303 && t < T.w303 + 3) els.push(<div key="303" style={{ ...text(80, '#dfe6f5', FONT.title), top: 1560, fontWeight: 400, opacity: fade(t, T.w303, T.w303 + 3) * 0.9 }}>3:03</div>);

  // The count: पुकार 1/3, 2/3, 3/3
  [B.js1, T.call2, T.call3].forEach((s, i) => {
    if (t < s || t > s + 3.2) return;
    els.push(<Pill key={`pk${i}`} top={220} opacity={fade(t, s, s + 3.2, 0.15)} red>पुकार {i + 1}/3</Pill>);
  });

  // Cliffhanger chips and the night count
  if (t >= T.kiran && t < T.yaadein) els.push(<Pill key="km" top={1540} opacity={fade(t, T.kiran + 0.6, T.yaadein)} size={40}>किरण = आरू की माँ</Pill>);
  if (t >= T.notAaru && t < T.raat) els.push(<Pill key="na" top={1540} opacity={fade(t, T.notAaru, T.raat)} size={44}>वो आरू नहीं था</Pill>);
  if (t >= T.raat && t < T.cta) els.push(<Pill key="r1" top={1540} opacity={interpolate(t, [T.raat, T.raat + 0.15], [0, 1], clamp)} red size={50}>🔴 रात 1/3</Pill>);

  // End card
  if (t >= T.cta - 0.3 && t < T.end - 0.75) {
    const a = (d: number, len = 0.35) => interpolate(t, [T.cta - 0.3 + d, T.cta - 0.3 + d + len], [0, 1], clamp) * interpolate(t, [T.end - 1.2, T.end - 0.8], [1, 0], clamp);
    const pulse = 1 + Math.sin(t * 5) * 0.03;
    els.push(
      <div key="en" style={{ ...text(64, '#d9dce4', FONT.memory), top: 470, opacity: a(0), fontWeight: 400 }}>किरण — 2027</div>,
      <Pill key="er" top={580} opacity={a(0.1)} red>🔴 रात 1/3</Pill>,
      <div key="p7" style={{ ...text(100, RED, FONT.title), top: 720, fontWeight: 400, opacity: a(0.3), textShadow: `0 0 34px rgba(224,36,46,0.8), ${OUTLINE}` }}>PART 7 में…</div>,
      <div key="tz" style={{ ...text(70), top: 870, opacity: a(0.5) }}>माँ की आवाज़…<br />किसे बुलाएगी?</div>,
      <div key="hd" style={{ ...text(50, '#fff'), top: 1100, opacity: a(0.7) }}>@hauntedtoons.horror</div>,
      <div key="fw" style={{ position: 'absolute', top: 1190, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(0.8) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 46, color: '#fff', padding: '12px 36px', border: `4px solid ${RED}`, borderRadius: 14, background: 'rgba(179,18,27,0.3)', transform: `scale(${pulse})`, textShadow: OUTLINE }}>
          FOLLOW करो · ताकि PART 7 मिस न हो
        </div>
      </div>,
      <div key="cm" style={{ ...text(36, '#EBD3A4'), top: 1330, opacity: a(1.0), fontWeight: 400 }}>कमेंट करो — किसकी आवाज़ पुकारे…<br />तो आप चुप नहीं रह पाओगे? 👇</div>,
    );
  }

  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<div style={{ position: 'absolute', top: 132, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 26, color: '#fff', opacity: 0.3, letterSpacing: 1 }}>@hauntedtoons.horror</div></AbsoluteFill>;
};

// ---------- Composition ----------

export const Part6: React.FC = () => {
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
      <ColorFlash t={t} at={T.title} peak={0.3} dur={0.35} />
      <ColorFlash t={t} at={B.js1} color="#ffffff" peak={0.3} dur={0.15} />
      <ColorFlash t={t} at={B.js2} peak={0.4} dur={0.2} />
      <ColorFlash t={t} at={B.js3} color="#ffffff" peak={0.5} dur={0.25} />
      <ColorFlash t={t} at={B.touch} peak={0.3} dur={0.1} />
      <Overlays t={t} />
      <Captions t={t} tl={tl} hidden={['p6-hook']} top={shot.captionTop} />
      <SoundDesign />
    </AbsoluteFill>
  );
};
