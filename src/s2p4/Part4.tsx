// कठपुतली — भाग 4/5 "कारख़ाना". Down under the dry fountain into the Sutradhar's workshop: the
// half-made people, ⚡ the tourist's jaw, Munia's parents, his own face on the bench, the register; Sunny's
// wrist, twenty lakh views, ⚡ Sunny's painted face; and the Sutradhar himself.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, random, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S2P4.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import {
  Ankle4Shot, BehindShot, CallShot, ChiselShot, CtaShot, HallShot, HookShot, keyTimes, MuniaShot, ParentsShot, PeopleShot, RecapShot,
  RegisterShot, RubShot, ShadowShot, SpiralShot, SunnyJumpShot, SunnyShot, SutradharShot, TableShot, TouristShot, TrapShot, TugShot,
  UploadShot, WristsShot, type ShotProps,
} from './shots';

const tl = makeTimeline(tlData as TimelineData);
const K = keyTimes(tl);
const END = tl.duration;

const Black: React.FC<ShotProps> = () => <AbsoluteFill style={{ background: '#000' }} />;
const TOP = 300, LOW = 1480;
const SHOTS: { C: React.FC<ShotProps>; from: number; to: number; fadeIn?: number; fadeOut?: number; captionTop?: number; vignette?: number }[] = [
  { C: HookShot, from: 0, to: K.title, fadeIn: 0, fadeOut: 0, captionTop: LOW },
  { C: Black, from: K.title, to: K.recap, fadeIn: 0, fadeOut: 0 },
  { C: RecapShot, from: K.recap, to: K.rub, fadeIn: 0, captionTop: 1560 },
  { C: RubShot, from: K.rub, to: K.tug, captionTop: LOW },
  { C: TugShot, from: K.tug, to: K.munia, fadeIn: 0.1, captionTop: LOW },
  { C: MuniaShot, from: K.munia, to: K.call, captionTop: LOW },
  { C: CallShot, from: K.call, to: K.trap, captionTop: TOP },
  { C: TrapShot, from: K.trap, to: K.spiral, captionTop: TOP },
  { C: SpiralShot, from: K.spiral, to: K.behind, captionTop: LOW },
  { C: BehindShot, from: K.behind, to: K.hall, fadeIn: 0, captionTop: TOP },
  { C: HallShot, from: K.hall, to: K.chisel, fadeIn: 0.4, captionTop: LOW },
  { C: ChiselShot, from: K.chisel, to: K.people, fadeIn: 0.15, captionTop: LOW },
  { C: PeopleShot, from: K.people, to: K.tourist, captionTop: LOW },
  { C: TouristShot, from: K.tourist, to: K.maa, fadeOut: 0, captionTop: LOW },
  { C: ParentsShot, from: K.maa, to: K.table, fadeIn: 0.15, captionTop: TOP },
  { C: TableShot, from: K.table, to: K.register, captionTop: TOP },
  { C: RegisterShot, from: K.register, to: K.sunny, fadeIn: 0.15, captionTop: 1660 },
  { C: SunnyShot, from: K.sunny, to: K.upload, captionTop: TOP },
  { C: UploadShot, from: K.upload, to: K.wrists, captionTop: 1720 },
  { C: WristsShot, from: K.wrists, to: K.sjumpIn, fadeIn: 0, captionTop: LOW },
  { C: SunnyJumpShot, from: K.sjumpIn, to: K.shadow, fadeIn: 0, fadeOut: 0, captionTop: TOP },
  { C: ShadowShot, from: K.shadow, to: K.sutradhar, fadeIn: 0.6, captionTop: LOW },
  { C: SutradharShot, from: K.sutradhar, to: K.ankle4, captionTop: LOW },
  { C: Ankle4Shot, from: K.ankle4, to: K.cut, fadeIn: 0, fadeOut: 0, captionTop: TOP },
  { C: Black, from: K.cut, to: K.cta, fadeIn: 0, fadeOut: 0 },
  { C: CtaShot, from: K.cta, to: END + 1, fadeIn: 0, fadeOut: 0, captionTop: 1360 },
];

// ---------- Sound ----------

const duck = (t: number) => {
  let d = 1;
  for (const s of tl.segments) d = Math.min(d, interpolate(t, [s.start - 0.15, s.start, s.end, s.end + 0.3], [1, 0.45, 0.45, 1], clamp));
  return d;
};
// Silences: before the tourist's jaw, when the whistling breath stops, at the final cut.
const hush = (t: number) =>
  Math.min(
    interpolate(t, [K.jaw - 1.4, K.jaw - 1.0, K.jaw, K.jaw + 0.4], [1, 0.08, 0.08, 1], clamp),
    interpolate(t, [K.shadow - 0.05, K.shadow + 0.05, K.shadow + 2.0, K.shadow + 3.0], [1, 0.03, 0.03, 1], clamp),
    interpolate(t, [K.cut - 0.05, K.cut, K.cta + 0.4, K.cta + 2.0], [1, 0.02, 0.02, 1], clamp),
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

const LAMPS = Array.from({ length: 7 }).map((_, i) => K.lampsOn[0] + ((K.lampsOn[1] - K.lampsOn[0]) * (i + 0.3)) / 8);

const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {tl.segments.map((s) => (
        <Sequence key={s.id} from={Math.round(s.start * fps)} durationInFrames={Math.ceil(s.fileDuration * fps) + 3} layout="none" name={s.id}>
          <Html5Audio src={staticFile(s.file)} />
        </Sequence>
      ))}

      {/* Hook: down in the dark, wood being shaved. */}
      <Cue bed src="sound/ambience/termites.wav" at={0} until={K.title} vol={0.35} loop />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={0} until={K.title} vol={0.3} loop />
      <Cue src="soundeffect/foley/wood-carve.wav" at={0.2} vol={0.55} />
      <Cue src="soundeffect/foley/wood-tak.wav" at={K.title} vol={0.8} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.title} vol={0.9} />
      <Cue src="soundeffect/impacts/cinematic-whoosh-deep-impact.mp3" at={K.title} vol={0.45} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={K.title + 0.03} vol={0.3} />
      <Cue src="soundeffect/glitch/glass-crack.wav" at={K.recap + 0.1} vol={0.6} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={K.recap} until={K.recap + 0.4} vol={0.3} />

      {/* His painted face; Munia tugging; the call. */}
      <Cue bed src="sound/ambience/dark-room-tone.mp3" at={K.rub} until={K.trap} vol={0.3} fadeIn={0.4} />
      <Cue src="soundeffect/human/strong-breathing.mp3" at={K.rub} until={K.tug} vol={0.45} fadeOut={0.3} />
      <Cue src="soundeffect/human/fast-heartbeat.mp3" at={K.rub} until={K.call} vol={0.3} loop fadeOut={0.4} />
      {[0.3, 0.9, 1.5].map((d, i) => <Cue key={`tg${d}`} src={i % 2 ? 'soundeffect/foley/ghunghroo-chhan-2.wav' : 'soundeffect/foley/ghunghroo-chhan.wav'} at={K.tug + d} vol={0.25} />)}
      <Cue src="soundeffect/glitch/rec-beep.wav" at={K.call + 0.4} vol={0.45} />

      {/* The trapdoor and the spiral stairs; from below, something breathing through a whistle. */}
      <Cue src="soundeffect/foley/scary-wooden-door-opening.mp3" at={K.hatch} vol={0.6} />
      <Cue src="soundeffect/foley/thread-pull.wav" at={K.hatch - 0.2} vol={0.35} />
      <Cue bed src="sound/ambience/termites.wav" at={K.spiral} until={K.shadow} vol={0.3} loop fadeIn={1} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.trap} until={K.shadow} loop
        volAt={(t) => interpolate(t, [K.trap, K.behind, K.tourist, K.sunny], [0.25, 0.35, 0.4, 0.3], clamp)} />
      <Cue src="soundeffect/foley/walking-on-stones.mp3" at={K.spiral} until={K.behind} vol={0.25} />
      {[0.8, 3.1, 5.6, 8.0].map((d) => <Cue key={`dr${d}`} src="soundeffect/foley/well-drip.wav" at={K.spiral + d} vol={0.35} />)}
      <Cue src="soundeffect/human/whistle-breath.wav" at={K.spiral + 0.5} until={K.shadow} loop
        volAt={(t) => interpolate(t, [K.spiral, K.breath, K.hall, K.shadow], [0.08, 0.45, 0.3, 0.3], clamp) * (duck(t) * 0.5 + 0.5)} />
      <Cue src="soundeffect/foley/ghunghroo-chhan-2.wav" at={K.turned + 0.15} vol={0.35} />
      <Cue src="soundeffect/glitch/short-impact-static.mp3" at={K.turned} vol={0.3} />

      {/* The workshop: the diyas light themselves one by one. */}
      {LAMPS.map((l) => <Cue key={`l${l}`} src="soundeffect/foley/diya-ignite.wav" at={l} vol={0.4} />)}
      <Cue src="soundeffect/foley/well-drip.wav" at={K.chisel + 0.8} vol={0.3} />
      <Cue src="soundeffect/foley/creaky-wood.mp3" at={K.people + 0.4} vol={0.35} />
      <Cue src="soundeffect/foley/creaky-wood.mp3" at={K.people + 2.2} vol={0.25} />
      {/* ⚡ the tourist's jaw: "खट" */}
      <Cue src="soundeffect/foley/wood-tak.wav" at={K.jaw} vol={1} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.jaw} vol={1} />
      <Cue src="soundeffect/impacts/door-bang.wav" at={K.jaw} vol={0.8} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.jaw} vol={0.7} />
      <Cue src="soundeffect/human/hollow-moan.wav" at={K.jaw + 0.05} vol={0.85} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={K.jaw + 0.02} until={K.jaw + 0.35} vol={0.4} />
      <Cue src="sound/drones/creepy-organ-drone.mp3" at={K.maa} until={K.table + 2} vol={0.18} fadeIn={1} fadeOut={1} />
      <Cue src="soundeffect/human/slow-heartbeat.mp3" at={K.table} until={K.sunny} vol={0.35} loop fadeOut={0.3} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.lastLine + 0.6} vol={0.4} />

      {/* Sunny: the whistle in Abhay's own breath, the mark on Sunny's wrist, twenty lakh views. */}
      <Cue src="soundeffect/human/whistle-breath.wav" at={tl.word('s2p4-sunny-2', 'ये सीटी')} until={tl.word('s2p4-sunny-2', 'ये सीटी') + 2.5} vol={0.35} fadeOut={0.6} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={K.wrist + 0.4} vol={0.3} />
      {[0.8, 1.6, 2.2, 2.7, 3.1, 3.4, 3.7, 3.9].map((d) => <Cue key={`n${d}`} src="soundeffect/glitch/rec-beep.wav" at={K.upload + d} vol={0.2} />)}
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.wrists} vol={0.5} />
      <Cue src="soundeffect/foley/thread-pull.wav" at={K.wrists} vol={0.35} />
      {/* ⚡ Sunny goes wooden: "पधारो सा…", the call drops. */}
      <Cue src="soundeffect/glitch/signal-interference.mp3" at={K.sjumpIn} until={K.sjump} vol={0.35} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.sjump} vol={1} />
      <Cue src="soundeffect/impacts/door-bang.wav" at={K.sjump} vol={0.8} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.sjump} vol={0.6} />
      <Cue src="soundeffect/glitch/glitch-static.mp3" at={K.sjump + 0.02} until={K.sjump + 0.4} vol={0.45} />
      <Cue src="soundeffect/human/boli-giggle.wav" at={tl.seg('s2p4-sunny-boli').end + 0.05} vol={0.5} />
      <Cue src="soundeffect/glitch/call-end.wav" at={K.callEnd} vol={0.6} />

      {/* The breathing stops. The shadow rises. */}
      <Cue src="soundeffect/risers/rumbling-swell.mp3" at={K.shadow + 2.0} vol={0.4} />
      <Cue src="sound/drones/low-drone-loop.wav" at={K.shadow + 1.5} until={K.cut} loop fadeIn={1.5}
        volAt={(t) => interpolate(t, [K.shadow, K.sutradhar, K.ankle4], [0.25, 0.5, 0.55], clamp)} />
      <Cue src="soundeffect/foley/thread-pull.wav" at={K.threads} vol={0.45} />
      <Cue src="soundeffect/foley/neck-creak.wav" at={K.shadow + 3.2} vol={0.4} />
      <Cue src="soundeffect/foley/ghunghroo-chhan.wav" at={K.ankle4 + 0.3} vol={0.9} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.ankle4 + 0.3} vol={0.5} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.cut} vol={1} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.cut} vol={0.5} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.cta + 0.5} until={END} vol={0.12} fadeIn={1.5} fadeOut={1} loop />
      <Cue src="soundeffect/foley/ghunghroo-chhan-2.wav" at={END - 1.1} vol={0.45} />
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
const Badge: React.FC<{ n: number; op: number }> = ({ n, op }) => (
  <div style={{ position: 'absolute', top: 120, right: 60, opacity: op, fontFamily: FONT.caption, fontWeight: 800, fontSize: 64, color: '#EBD3A4', textShadow: OUTLINE }}>🔔 {n}/7</div>
);

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const frame = useCurrentFrame();
  const els: React.ReactNode[] = [];

  const hookOut = interpolate(t, [K.title - 0.25, K.title], [1, 0], clamp);
  if (hookOut > 0) {
    els.push(
      <div key="hook" style={{ ...text(84), top: 260, opacity: hookOut }}>
        हवेली के नीचे एक कारख़ाना है…<br />
        <span style={{ color: RED, textShadow: `0 0 30px rgba(224,36,46,0.7), ${OUTLINE}` }}>जहाँ इंसान लकड़ी बनते हैं।</span>
      </div>,
      <div key="hp" style={{ ...text(38, '#e8d8c8'), top: 1720, opacity: 0.8 * hookOut, fontWeight: 400 }}>🎧 हेडफ़ोन लगाकर सुनें</div>,
    );
  }
  if (t >= K.title && t < K.recap) {
    const op = interpolate(t, [K.title, K.title + 0.12, K.recap - 0.3, K.recap], [0, 1, 1, 0], clamp);
    const g = t - K.title < 0.35 ? (random(`tg${frame}`) - 0.5) * 30 : 0;
    els.push(
      <AbsoluteFill key="title" style={{ background: '#000', opacity: op }}>
        <div style={{ ...text(190, '#f3efe6', FONT.title), top: 690, fontWeight: 400, textShadow: `${g}px 0 0 rgba(224,36,46,0.9), ${-g}px 0 0 rgba(60,200,255,0.6), 0 0 40px rgba(179,18,27,0.8)` }}>कठपुतली</div>
        <div style={{ ...text(52, '#c9c2b5'), top: 950, fontWeight: 400, letterSpacing: 4 }}>भाग 4/5 · कारख़ाना</div>
      </AbsoluteFill>,
    );
  }
  if (t >= K.recap && t < K.rub) {
    els.push(<div key="pichhle" style={{ ...text(40, '#cfc8bb'), top: 240, fontWeight: 400, letterSpacing: 2, opacity: 0.85 }}>पिछले भाग में…</div>);
    els.push(<Badge key="b3" n={3} op={1} />);
  }
  if (t >= K.views && t < K.wrists) {
    const op = interpolate(t, [K.views, K.views + 0.2], [0, 1], clamp);
    els.push(
      <div key="vw" style={{ position: 'absolute', top: 300, width: 1080, textAlign: 'center', opacity: op, background: 'rgba(0,0,0,0.55)', padding: '20px 0' }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 150, color: RED, textShadow: `0 0 30px rgba(224,36,46,0.6), ${OUTLINE}` }}>20,00,000</div>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 56, color: '#fff', textShadow: OUTLINE, letterSpacing: 6 }}>VIEWS</div>
      </div>,
    );
  }
  if (t >= K.ankle4 && t < K.cut) els.push(<Badge key="b4" n={4} op={interpolate(t, [K.ankle4 + 0.3, K.ankle4 + 0.5], [0, 1], clamp)} />);

  if (t >= K.cta) {
    const a = (d: number, len = 0.6) => interpolate(t, [K.cta + d, K.cta + d + len], [0, 1], clamp);
    const pulse = 1 + Math.sin(t * 5) * 0.03;
    els.push(
      <div key="next" style={{ ...text(60, '#cfc8bb'), top: 400, opacity: a(0.2), fontWeight: 400, letterSpacing: 4 }}>आख़िरी भाग</div>,
      <div key="name" style={{ ...text(170, '#f3efe6', FONT.title), top: 470, fontWeight: 400, opacity: a(0.4, 0.9), textShadow: `0 0 40px rgba(179,18,27,0.8), ${OUTLINE}` }}>सूत्रधार</div>,
      <div key="follow" style={{ position: 'absolute', top: 760, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(1.2) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 62, color: '#fff', padding: '12px 48px', border: `4px solid ${RED}`, borderRadius: 18, background: 'rgba(179,18,27,0.28)', transform: `scale(${pulse})`, textShadow: OUTLINE }}>
          FOLLOW करो — आख़िरी भाग के लिए
        </div>
      </div>,
      <div key="cm" style={{ ...text(48, '#EBD3A4'), top: 1600, opacity: a(2.2) }}>कमेंट करो —<br />तुमने भी वो फुटेज देखी है? अपनी कलाई देखो 👀</div>,
    );
  }

  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}</AbsoluteFill>;
};

// ---------- Composition ----------

export const S2Part4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const shot = SHOTS.find((s) => t >= s.from && t < s.to) ?? SHOTS[SHOTS.length - 1];
  const fi = shot.fadeIn ?? 0.35, fo = shot.fadeOut ?? 0.25;
  const opacity = Math.min(
    fi > 0 ? interpolate(t, [shot.from, shot.from + fi], [0, 1], clamp) : 1,
    fo > 0 ? interpolate(t, [shot.to - fo, shot.to], [1, 0], clamp) : 1,
  );
  const C = shot.C;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill style={{ opacity }}>
        <Flicker amount={0.05}><C t={t} tl={tl} start={shot.from} end={shot.to} /></Flicker>
      </AbsoluteFill>
      <Vignette strength={shot.vignette ?? 0.92} />
      <Grain />
      <ColorFlash t={t} at={K.title} peak={0.35} dur={0.4} />
      <ColorFlash t={t} at={K.jaw} peak={0.55} dur={0.35} />
      <ColorFlash t={t} at={K.sjump} peak={0.45} dur={0.35} />
      <ColorFlash t={t} at={K.ankle4 + 0.3} color="#ffd28a" peak={0.15} dur={0.3} />
      <ColorFlash t={t} at={K.cut} peak={0.25} dur={0.4} />
      <Overlays t={t} />
      <Captions t={t} tl={tl} hidden={[]} top={shot.captionTop} />
      <SoundDesign />
    </AbsoluteFill>
  );
};
