import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S1P1.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import {
  BehindShot, CallRoomShot, CliffShot, CourtyardShot, CrackShot, CtaShot, DoorCallShot, DoorOpenShot,
  FlashbackShot, HookShot, PhoneShot, RaatShot, VillageShot, type ShotProps,
} from './shots';

const tl = makeTimeline(tlData as TimelineData);

// Key moments, all derived from the voiceover timing.
const T = {
  hookRuleEnd: tl.seg('s00-hook-rule').end,
  jawab: tl.word('s00-hook-rule', 'जवाब'),
  title: tl.scene('gaon').start,
  gaonLine: tl.seg('s02-gaon').start,
  powerOff: tl.word('s02-gaon', 'चली'),
  kundiGaon: tl.word('s02-gaon', 'कुंडी'),
  niyam: tl.scene('niyam').start,
  kundiNiyam: tl.word('s03-niyam-intro', 'कुंडी'),
  rule: tl.word('s03-niyam-nani', 'सिर्फ़'),
  niyamEnd: tl.seg('s03-niyam-ruk').end,
  raat: tl.scene('raat').start,
  aangan: tl.scene('aangan').start,
  clock: tl.scene('clock').start,
  cricketsStop: tl.word('s04-3am', 'बंद'),
  call1: tl.seg('s05-call1').start,
  khaali: tl.seg('s05-khaali').start,
  call2: tl.seg('s06-call2').start,
  diyaOut: tl.word('s06-diya', 'बुझ'),
  waitStart: tl.seg('s06-wait').end,
  call3: tl.seg('s07-call3').start,
  kundiOpen: tl.word('s07-insaan', 'कुंडी'),
  doorOpen: tl.scene('doorOpen').start,
  courtyard: tl.scene('emptyCourtyard').start,
  behindHit: tl.seg('s08-maa-peeche').end + 0.15,
  peecheSe: tl.seg('s08-peeche-se').start,
  cliff: tl.scene('cliff').start,
  cut: tl.scene('cta').start,
  end: tl.duration,
};

// captionTop: move captions off the shot's focal point (photo, crack, phone screen).
const LOW = 1480;
const SHOTS: { scenes: string[]; C: React.FC<ShotProps>; fadeIn?: number; fadeOut?: number; captionTop?: number }[] = [
  { scenes: ['hook'], C: HookShot, fadeIn: 0 },
  { scenes: ['gaon'], C: VillageShot },
  { scenes: ['niyam'], C: FlashbackShot, fadeOut: 0.08 },
  { scenes: ['raat'], C: RaatShot },
  { scenes: ['aangan'], C: CrackShot, captionTop: LOW },
  { scenes: ['clock'], C: PhoneShot, captionTop: LOW },
  { scenes: ['call1', 'emptyCot'], C: CallRoomShot },
  { scenes: ['call2', 'wait', 'call3'], C: DoorCallShot },
  { scenes: ['doorOpen'], C: DoorOpenShot, fadeOut: 0, captionTop: LOW },
  { scenes: ['emptyCourtyard'], C: CourtyardShot, fadeIn: 0, captionTop: LOW },
  { scenes: ['behind'], C: BehindShot },
  { scenes: ['cliff'], C: CliffShot, fadeOut: 0, captionTop: LOW },
  { scenes: ['cta'], C: CtaShot, fadeIn: 0 },
];

const RANGES = SHOTS.map((s) => ({ ...s, start: tl.scene(s.scenes[0]).start, end: tl.scene(s.scenes[s.scenes.length - 1]).end }));

// ---------- Sound ----------

// Beds dip under any voice line (sidechain-style ducking, 0.15s ramps).
const duck = (t: number) => {
  let d = 1;
  for (const s of tl.segments) {
    const k = interpolate(t, [s.start - 0.15, s.start, s.end, s.end + 0.3], [1, 0.45, 0.45, 1], clamp);
    d = Math.min(d, k);
  }
  return d;
};
// After the crickets stop at 3:03 everything goes quiet except the clock; same while he holds his breath.
const hush = (t: number) =>
  Math.min(
    interpolate(t, [T.cricketsStop + 0.1, T.cricketsStop + 0.3, T.call1 - 0.3, T.call1], [1, 0.12, 0.12, 1], clamp),
    interpolate(t, [T.waitStart - 0.3, T.waitStart, T.call3, T.call3 + 0.5], [1, 0.25, 0.25, 1], clamp),
  );

const Cue: React.FC<{
  src: string; at: number; until?: number; vol?: number; fadeIn?: number; fadeOut?: number; loop?: boolean;
  volAt?: (tAbs: number) => number; bed?: boolean;
}> = ({ src, at, until, vol = 1, fadeIn = 0, fadeOut = 0, loop, volAt, bed }) => {
  const { fps } = useVideoConfig();
  const from = Math.round(at * fps);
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
    <Sequence from={from} durationInFrames={dur} layout="none" name={src.split('/').pop()}>
      <Html5Audio src={staticFile(src)} volume={volume} loop={loop} />
    </Sequence>
  );
};

const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {/* Voice */}
      {tl.segments.map((s) => (
        <Sequence key={s.id} from={Math.round(s.start * fps)} durationInFrames={Math.ceil(s.fileDuration * fps) + 3} layout="none" name={s.id}>
          <Html5Audio src={staticFile(s.file)} />
        </Sequence>
      ))}

      {/* Beds */}
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={0} until={T.cut} vol={0.14} fadeIn={0.4} loop />
      <Cue bed src="sound/drones/drone-terror-ambience.mp3" at={0.2} until={T.title + 0.3} vol={0.26} fadeIn={2} fadeOut={0.3} />
      <Cue bed src="sound/ambience/night-crickets-loop.mp3" at={T.gaonLine - 1} until={T.niyam} vol={0.26} fadeIn={1} fadeOut={0.6} loop />
      <Cue bed src="sound/music/haunted-slow-orchestra.mp3" at={T.niyam} until={T.niyamEnd + 0.05} vol={0.34} fadeIn={1.2} />
      <Cue bed src="soundeffect/foley/diya-flame-flutter.wav" at={T.niyam + 4} until={T.niyamEnd} vol={0.22} fadeIn={1} loop />
      {/* Crickets come back with the night... and stop dead at 3:03. */}
      <Cue bed src="sound/ambience/night-crickets-loop.mp3" at={T.raat} until={T.cricketsStop + 0.15} vol={0.3} fadeIn={1.2} loop />
      <Cue bed src="soundeffect/human/sleep-breathing.mp3" at={T.raat + 0.5} until={T.cricketsStop + 0.15} vol={0.28} fadeIn={1} loop />
      <Cue bed src="soundeffect/foley/diya-flame-flutter.wav" at={T.aangan} until={T.clock} vol={0.28} fadeIn={0.5} fadeOut={0.5} loop />
      <Cue src="soundeffect/foley/clock-tick-tock.mp3" at={T.clock} until={T.call1} vol={0.22} fadeIn={0.3} loop />
      <Cue
        bed src="sound/drones/low-drone-loop.wav" at={T.raat} until={T.cut} loop
        volAt={(t) => interpolate(t, [T.raat, T.call2, T.cliff, T.cut], [0.12, 0.26, 0.5, 0.6], clamp)}
      />
      <Cue bed src="sound/drones/creepy-organ-drone.mp3" at={T.call2} until={T.cut} vol={0.16} fadeIn={3} loop />
      <Cue src="soundeffect/human/slow-heartbeat.mp3" at={T.waitStart - 0.2} until={T.call3 + 0.4} vol={0.8} fadeIn={0.2} fadeOut={0.4} />
      <Cue bed src="sound/ambience/terror-night-ambiance.mp3" at={T.courtyard} until={T.cut} vol={0.22} fadeIn={1} />
      <Cue src="soundeffect/human/fast-heartbeat.mp3" at={T.peecheSe} until={T.cliff + 0.5} vol={0.3} fadeIn={0.3} fadeOut={0.5} loop />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={T.cut + 1.0} until={T.end} vol={0.12} fadeIn={1.5} fadeOut={1} loop />

      {/* One-shots */}
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={T.hookRuleEnd + 0.05} vol={0.55} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={T.title} vol={0.8} />
      <Cue src="soundeffect/impacts/cinematic-whoosh-deep-impact.mp3" at={T.title} vol={0.45} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={T.title + 0.03} vol={0.25} />
      <Cue src="soundeffect/foley/dog-howl-distant.mp3" at={T.gaonLine + 1.2} vol={0.12} />
      <Cue src="soundeffect/glitch/power-cut.wav" at={T.powerOff - 1.7} vol={0.4} />
      <Cue src="soundeffect/foley/old-door-lock.mp3" at={T.kundiGaon} vol={0.32} />
      <Cue src="soundeffect/foley/old-door-lock.mp3" at={T.kundiGaon + 0.9} vol={0.18} />
      <Cue src="soundeffect/foley/old-door-lock.mp3" at={T.kundiNiyam + 0.2} vol={0.55} />
      <Cue src="soundeffect/foley/owl-shriek.mp3" at={T.aangan + 1.4} vol={0.1} />
      <Cue src="soundeffect/risers/horror-swish.mp3" at={T.khaali} vol={0.35} />
      <Cue src="soundeffect/human/single-heartbeat.mp3" at={T.khaali + 0.2} vol={0.7} />
      <Cue src="soundeffect/risers/suspense-swell.mp3" at={T.khaali + 0.4} vol={0.3} />
      <Cue src="soundeffect/risers/flame-out-swoosh.mp3" at={T.diyaOut + 0.25} vol={0.5} />
      <Cue src="soundeffect/foley/old-door-lock.mp3" at={T.kundiOpen + 0.35} vol={0.7} />
      <Cue src="soundeffect/foley/scary-wooden-door-opening.mp3" at={T.doorOpen + 0.1} vol={0.75} />
      <Cue src="sound/ambience/scary-graveyard-wind.mp3" at={T.courtyard} until={T.courtyard + 6} vol={0.45} fadeIn={0.3} fadeOut={1.5} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={T.behindHit} vol={0.9} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={T.behindHit} vol={0.45} />
      <Cue src="soundeffect/human/tinnitus-ring.wav" at={T.behindHit + 0.1} vol={0.1} />
      <Cue src="soundeffect/risers/terror-sweep.mp3" at={T.cliff} vol={0.45} />
      <Cue src="soundeffect/risers/reverse-riser.wav" at={T.cut - 4} vol={0.5} />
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

  // Hook: visible from frame 0.
  const hookOut = interpolate(t, [T.hookRuleEnd + 0.3, T.hookRuleEnd + 0.7], [1, 0], clamp);
  if (hookOut > 0) {
    const jaw = interpolate(t, [T.jawab - 0.05, T.jawab + 0.1], [0, 1], clamp);
    els.push(
      <div key="hp" style={{ ...text(38, '#bfc6d6'), top: 190, opacity: interpolate(t, [5, 6], [0.8, 0], clamp) * hookOut, fontWeight: 400 }}>
        🎧 हेडफ़ोन लगाकर सुनें
      </div>,
      <div key="hook" style={{ ...text(96), top: 420, opacity: hookOut }}>
        अगर रात को कोई<br />आपका नाम पुकारे…
        <div style={{ color: '#E0242E', fontSize: 104, marginTop: 18, opacity: jaw, transform: `scale(${1.25 - 0.25 * jaw})`, textShadow: `0 0 30px rgba(224,36,46,0.7), ${OUTLINE}` }}>
          तो जवाब मत देना।
        </div>
      </div>,
    );
  }

  // Title card (inside the silence before the village line).
  const tIn = T.title, tOut = T.gaonLine - 0.15;
  if (t >= tIn && t < tOut) {
    const op = interpolate(t, [tIn, tIn + 0.15, tOut - 0.45, tOut], [0, 1, 1, 0], clamp);
    const g = t - tIn < 0.35 ? (random(`tg${frame}`) - 0.5) * 30 : 0;
    els.push(
      <AbsoluteFill key="title" style={{ background: '#000', opacity: op }}>
        <div style={{ ...text(170, '#f3efe6', FONT.title), top: 700, fontWeight: 400, textShadow: `${g}px 0 0 rgba(224,36,46,0.9), ${-g}px 0 0 rgba(60,200,255,0.6), 0 0 40px rgba(179,18,27,0.8)` }}>
          जवाब मत देना
        </div>
        <div style={{ ...text(52, '#c9c2b5'), top: 940, fontWeight: 400, letterSpacing: 4 }}>भाग 1/5 · पहली पुकार</div>
      </AbsoluteFill>,
    );
  }

  // The rule, written like a note during Nani's line.
  if (t >= T.rule && t < T.niyamEnd) {
    const op = interpolate(t, [T.rule, T.rule + 0.4, T.niyamEnd - 0.3, T.niyamEnd], [0, 1, 1, 0], clamp);
    els.push(
      <div key="rule" style={{ ...text(66, '#EBD3A4', FONT.memory), top: 330, opacity: op, fontWeight: 400 }}>
        नियम:<br />वो सिर्फ़ <span style={{ color: '#ff5a4f' }}>2</span> बार बुलाती है
      </div>,
    );
  }

  // Call counters.
  ([['s05-call1', '1', 'पहली पुकार'], ['s06-call2', '2', 'दूसरी पुकार'], ['s07-call3', '3', 'तीसरी पुकार']] as const).forEach(([id, n, label]) => {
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

  // Heartbeat pulse while he holds his breath.
  if (t > T.waitStart && t < T.call3 + 0.3) {
    const beat = Math.pow(Math.max(0, Math.sin((t - T.waitStart) * Math.PI * 2 * 1.0)), 10);
    els.push(<AbsoluteFill key="pulse" style={{ background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 35%, rgba(90,0,0,0.85) 100%)', opacity: 0.25 + beat * 0.6 }} />);
  }

  // CTA
  if (t >= T.cut) {
    const a = (d: number, len = 0.5) => interpolate(t, [T.cut + d, T.cut + d + len], [0, 1], clamp);
    const pulse = 1 + Math.sin(t * 5) * 0.03;
    els.push(
      <div key="p2" style={{ ...text(180, '#f3efe6', FONT.title), top: 470, fontWeight: 400, opacity: a(0.9), textShadow: `0 0 40px rgba(179,18,27,0.8), ${OUTLINE}` }}>भाग 2</div>,
      <div key="jald" style={{ ...text(64, '#cfc8bb'), top: 700, opacity: a(1.3) }}>जल्द आ रहा है…</div>,
      <div key="follow" style={{ position: 'absolute', top: 860, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(2.4) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 72, color: '#fff', padding: '14px 56px', border: '4px solid #E0242E', borderRadius: 18, background: 'rgba(179,18,27,0.28)', transform: `scale(${pulse})`, textShadow: OUTLINE }}>
          FOLLOW करो
        </div>
      </div>,
      <div key="miss" style={{ ...text(42, '#bdb6aa'), top: 1000, opacity: a(2.7), fontWeight: 400 }}>ताकि भाग 2 मिस न हो</div>,
      <div key="cm" style={{ ...text(44, '#EBD3A4'), top: 1330, opacity: a(4.6) }}>कमेंट में बताओ —<br />आपकी नानी-दादी कौन सा नियम बताती थीं?</div>,
    );
  }

  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}</AbsoluteFill>;
};

// ---------- Composition ----------

export const Part1: React.FC = () => {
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
      <ColorFlash t={t} at={T.khaali + 0.2} color="#ffffff" peak={0.12} dur={0.25} />
      <ColorFlash t={t} at={T.behindHit} color="#ffffff" peak={0.22} dur={0.3} />
      <ColorFlash t={t} at={T.cut - 0.25} peak={0.6} dur={0.25} />
      <Overlays t={t} />
      <Captions t={t} tl={tl} hidden={['s00-hook-rule', 's10-cta']} top={shot.captionTop} />
      <SoundDesign />
    </AbsoluteFill>
  );
};
