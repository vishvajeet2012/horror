// उतारा — PART 2 "फेरे" (HauntedToons). Recap: awake barefoot at the peepal, her laugh. Hook: "आप कभी नींद
// में चले हो?" — Ankit sleepwalking, the chunri pulling him. Morning: Guddi's haldi; the doll he left at
// the crossroads is under his pillow; Dadi: a maiden bride's bala, it wants seven pheras; the chunri's
// bruise on his wrist. By day at the crossroads, a shard: "गुड्डी" in sindoor, a silver ghungroo on the
// black thread. Night: he ties himself to the charpai; a dholak thaap, a wedding beat and women humming
// in the courtyard — empty, the house asleep; the beat stops dead; humming at his ear, a sob, a laugh, the
// lantern dies, ⚡ her face over him. Dawn at the peepal, the rope snapped — फेरे 3/7. Guddi at the
// upstairs window, henna on her hands: "शुक्रिया भैया।" She steps back… her ghoonghat in the dark ⚡.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S5P2.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { RED } from '../lib/ut';
import { Black, DadiLantern, EndBg, GhoonghatJump, PrintCircle, TitleBg, WakePeepal } from '../lib/ut-p1';
import {
  BrokenRope, CrossDay, DawnPeepal, GhoonghatOver, GuddiWindow, HaldiDay, HouseWindow, NightAangan, PillowDoll, RopeCharpai, RopeFace, ShardName,
  SleepWalk, WristMark,
} from '../lib/ut-p2';

const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg, w = tl.word;
const END = tl.duration;
const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const LOOP = 0.6; // last seconds: fade back into the frame-0 shot (loop seam, AGENTS.md retention rules)
const talkOf = (t: number, id: string) => (t >= s(id).start && t < s(id).end ? 1 : 0);

const K = {
  recapLaugh: s('u2-recap2').start - 0.1,
  hook: s('u2-hook').start - 0.5,
  title: s('u2-hook').end + 0.4,
  haldi: s('u2-haldi').start - 0.3,
  pillow: s('u2-takiya').start - 0.3,
  lift: w('u2-takiya', 'वो मेरे'),
  dadi: s('u2-dadi1').start - 0.3,
  wrist: s('u2-kalaai').start - 0.3,
  cross: s('u2-naam').start - 0.4,
  shard: w('u2-naam', 'सिंदूर से') - 0.2,
  name: s('u2-guddi').start,
  bell: w('u2-guddi', 'चाँदी का'),
  rope: s('u2-rassi').start - 0.4,
  thaap: s('u2-rassi').end + 0.8,
  aangan: s('u2-rassi').end + 1.1,
  lookUp: s('u2-khaali').start - 0.1,
  stop: w('u2-khaali', 'आँगन ख़ाली') - 0.1,
  face: s('u2-khaali').end + 0.4,
  over: s('u2-hansi').start + 0.2,
  out: s('u2-hansi').start + 0.75,
  dawn: s('u2-subah').start - 2.0,
  rope2: w('u2-subah', 'रस्सी'),
  count: s('u2-teen').start - 0.2,
  house: s('u2-wapas').start - 0.6,
  close: w('u2-wapas', 'गुड्डी खड़ी') - 0.1,
  back: s('u2-shukriya').end + 0.6,
  jump: s('u2-shukriya').end + 1.6,
  jumpEnd: s('u2-shukriya').end + 2.3,
  end: s('u2-cta').start - 0.6,
};

// ---------- Picture ----------

const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t < K.recapLaugh) return <WakePeepal t={t} p={prog(t, 0, K.recapLaugh)} look={Math.sin(t * 2.2) * 0.8} />;
  if (t < K.hook) return <GhoonghatJump t={t} p={prog(t, K.recapLaugh, K.hook)} />;
  if (t < K.title) return <SleepWalk t={t} p={prog(t, K.hook, K.title)} />;
  if (t < K.haldi) return <TitleBg t={t} p={prog(t, K.title, K.haldi)} />;
  if (t < K.pillow) return <HaldiDay t={t} p={prog(t, K.haldi, K.pillow)} />;
  if (t < K.dadi) return <PillowDoll t={t} lift={prog(t, K.lift - 0.5, K.lift + 0.4)} p={prog(t, K.lift, K.dadi)} />;
  if (t < K.wrist) return <DadiLantern t={t} talk={talkOf(t, 'u2-dadi1') || talkOf(t, 'u2-dadi2')} down={0} z={1.2 + prog(t, K.dadi, K.wrist) * 0.15} />;
  if (t < K.cross) return <WristMark t={t} p={prog(t, K.wrist, K.cross)} />;
  if (t < K.shard) return <CrossDay t={t} />;
  if (t < K.rope) return <ShardName t={t} zoom={prog(t, K.bell - 0.3, K.bell + 0.9)} />;
  if (t < K.aangan) return <RopeCharpai t={t} lit={1} p={prog(t, K.rope, K.aangan)} />;
  if (t < K.lookUp) return <NightAangan t={t} shake={t >= K.thaap ? 0.55 : 0} />;
  if (t < K.stop) return <RopeFace t={t} lit={1} look={-0.9} lift={prog(t, K.lookUp, K.lookUp + 0.6)} />;
  if (t < K.face) return <NightAangan t={t} shake={Math.max(0, 0.5 - (t - K.stop))} />;
  if (t < K.over) return <RopeFace t={t} lit={1} look={t >= s('u2-kaan').start ? -1 : Math.sin(t * 1.4) * 0.5} />;
  if (t < K.out) return <GhoonghatOver t={t} p={prog(t, K.over, K.out)} />;
  if (t < K.dawn) return <Black />;
  if (t < K.rope2) return <DawnPeepal t={t} p={prog(t, K.dawn, K.rope2)} />;
  if (t < K.count) return <BrokenRope t={t} />;
  if (t < K.house) return <PrintCircle t={t} rise={prog(t, K.count, K.house)} arc={1} />;
  if (t < K.close) return <HouseWindow t={t} p={prog(t, K.house, K.close)} />;
  if (t < K.jump) return <GuddiWindow t={t} talk={talkOf(t, 'u2-shukriya')} back={prog(t, K.back, K.jump - 0.1)} show={0} />;
  if (t < K.jumpEnd) return <GuddiWindow t={t} talk={0} back={1} show={1} />;
  if (t < K.end) return <Black />;
  // Loop: the last beat is frame 0 again, so the reel flows straight back into its start.
  if (t >= END - LOOP) return (
    <g>
      <WakePeepal t={t} p={0} look={0} />
      <rect width={1080} height={1920} fill="#05070c" opacity={1 - prog(t, END - LOOP, END - 0.2)} />
    </g>
  );
  return <EndBg t={t} />;
};

// ---------- Sound ----------

const duck = (t: number) => {
  let d = 1;
  for (const g of tl.segments) if (!g.overlay) d = Math.min(d, interpolate(t, [g.start - 0.15, g.start, g.end, g.end + 0.3], [1, 0.55, 0.55, 1], clamp));
  return d;
};

const Cue: React.FC<{ src: string; at: number; until?: number; vol?: number; fadeIn?: number; fadeOut?: number; loop?: boolean; bed?: boolean }> = ({
  src, at, until, vol = 1, fadeIn = 0, fadeOut = 0, loop, bed,
}) => {
  const { fps } = useVideoConfig();
  const dur = until !== undefined ? Math.max(1, Math.round((until - at) * fps)) : undefined;
  const volume = (f: number) => {
    const local = f / fps, tAbs = at + local;
    let v = vol;
    if (bed) v *= duck(tAbs);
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

const F = 'soundeffect/foley/';
const STEPS = Array.from({ length: 6 }).map((_, i) => K.hook + 0.3 + i * 0.7).filter((a) => a < K.title - 0.3);

const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {tl.segments.map((g) => (
        <Sequence key={g.id} from={Math.round(g.start * fps)} durationInFrames={Math.ceil(g.fileDuration * fps) + 3} layout="none" name={g.id}>
          <Html5Audio src={staticFile(g.file)} />
        </Sequence>
      ))}
      {/* Recap. */}
      <Cue bed src="sound/ambience/night-crickets-loop.mp3" at={0} until={K.recapLaugh} vol={0.25} fadeOut={0.1} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.recapLaugh} until={K.recapLaugh + 1} vol={0.75} fadeOut={0.5} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.recapLaugh} vol={0.6} />
      {/* Hook: sleepwalking — wind, slow bare steps, a payal with them. */}
      <Cue bed src="sound/ambience/scary-wind.mp3" at={K.hook} until={K.title} vol={0.25} fadeIn={0.4} fadeOut={0.3} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.hook} until={K.title} vol={0.22} loop fadeIn={0.6} />
      {STEPS.map((a, i) => <Cue key={`s${i}`} src={`${F}payal.wav`} at={a} until={a + 0.45} vol={0.18} fadeOut={0.15} />)}
      {/* Title. */}
      <Cue src="soundeffect/risers/reverse-riser.wav" at={K.title - 1.1} vol={0.35} />
      <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={K.title} vol={0.55} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.title} vol={0.5} />
      <Cue src={`${F}temple-bell.wav`} at={K.title + 0.2} until={K.haldi} vol={0.3} fadeOut={0.6} />
      {/* Haldi morning: chatter, the same dholak beat — cheerful by day. */}
      <Cue bed src="sound/ambience/bazaar-crowd.mp3" at={K.haldi} until={K.pillow} vol={0.16} fadeIn={0.4} fadeOut={0.4} />
      <Cue bed src={`${F}dholak-beat.wav`} at={K.haldi} until={K.pillow} vol={0.3} fadeIn={0.3} fadeOut={0.4} />
      <Cue bed src="sound/music/best1.mp3" at={K.haldi} until={K.cross} vol={0.14} fadeIn={1} fadeOut={1} />
      {/* The doll under the pillow; Dadi. */}
      <Cue src="soundeffect/human/single-heartbeat.mp3" at={K.lift} vol={0.5} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={K.lift + 0.1} vol={0.4} />
      <Cue bed src={`${F}diya-flame-flutter.wav`} at={K.dadi} until={K.wrist} vol={0.25} fadeOut={0.3} />
      <Cue bed src="sound/drones/suspense-mystery-bass.mp3" at={K.dadi} until={K.cross + 0.5} vol={0.2} fadeIn={0.8} fadeOut={0.5} />
      {/* The crossroads by day: crows; the name; the ghungroo. */}
      <Cue src={`${F}crow-caw.mp3`} at={K.cross + 0.2} vol={0.3} />
      <Cue bed src="sound/ambience/soft-wind-interior.mp3" at={K.cross} until={K.rope} vol={0.2} fadeIn={0.4} fadeOut={0.4} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={K.name} vol={0.5} />
      <Cue src={`${F}ghunghroo-chhan.wav`} at={K.bell} vol={0.5} />
      {/* Night: the rope; crickets — until the thaap. */}
      <Cue src={`${F}thread-pull.wav`} at={K.rope + 0.9} vol={0.55} />
      <Cue src={`${F}creaky-wood.mp3`} at={K.rope + 1.6} until={K.rope + 3.2} vol={0.25} fadeOut={0.4} />
      <Cue bed src="sound/ambience/night-crickets-loop.mp3" at={K.rope} until={K.thaap} vol={0.3} fadeOut={0.05} />
      <Cue src={`${F}dholak-thaap.wav`} at={K.thaap} vol={0.8} />
      {/* The same beat in the empty courtyard; it stops dead when he looks. */}
      <Cue src={`${F}dholak-beat.wav`} at={K.aangan} until={K.stop} vol={0.32} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.thaap} until={K.dawn} vol={0.2} loop fadeIn={1.5} fadeOut={0.5} />
      <Cue src="soundeffect/human/tinnitus-ring.wav" at={K.face} until={K.over} vol={0.05} fadeIn={0.6} fadeOut={0.2} />
      {/* Hum, sob, laugh at his ear; the lantern dies; ⚡ her face over him. */}
      <Cue src="soundeffect/risers/flame-out-swoosh.mp3" at={K.over - 0.15} vol={0.55} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.over} until={K.over + 1} vol={0.9} fadeOut={0.5} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.over} vol={0.8} />
      {/* Dawn at the peepal. */}
      <Cue bed src="sound/ambience/scary-wind.mp3" at={K.dawn} until={K.house} vol={0.25} fadeIn={0.5} fadeOut={0.5} />
      <Cue src={`${F}temple-bell.wav`} at={K.dawn + 0.3} until={K.dawn + 3} vol={0.25} fadeOut={1} />
      <Cue src="soundeffect/human/single-heartbeat.mp3" at={K.count} vol={0.5} />
      {/* Back at the house: crows, the wedding house waking; Guddi at the window. */}
      <Cue src={`${F}crow-caw.mp3`} at={K.house + 0.3} vol={0.22} />
      <Cue bed src="sound/ambience/bazaar-crowd.mp3" at={K.house} until={K.close + 0.5} vol={0.08} fadeIn={0.5} fadeOut={0.5} />
      <Cue bed src="sound/drones/suspense-mystery-bass.mp3" at={K.close} until={K.jump} vol={0.22} fadeIn={1} fadeOut={0.1} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={s('u2-shukriya').end + 0.2} vol={0.4} />
      <Cue src={`${F}payal.wav`} at={K.jump - 0.6} until={K.jump - 0.1} vol={0.35} fadeOut={0.15} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.jump} until={K.jump + 1} vol={0.95} fadeOut={0.5} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.jump} vol={0.9} />
      <Cue src="soundeffect/glitch/short-impact-static.mp3" at={K.jumpEnd} vol={0.5} />
      {/* End card; the bell again. */}
      <Cue bed src="sound/music/best2.mp3" at={K.end} until={END} vol={0.2} fadeIn={1} fadeOut={1.2} />
      <Cue src={`${F}temple-bell.wav`} at={END - 1.4} until={END} vol={0.3} />
      {/* Loop seam: frame 0's bed comes back under the last beat. */}
      <Cue src="sound/ambience/night-crickets-loop.mp3" at={END - LOOP - 0.3} until={END} vol={0.25} fadeIn={0.4} />
    </>
  );
};

// ---------- Text ----------

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';
const redGlow = `0 0 24px rgba(255,40,40,0.6), ${OUTLINE}`;
const text = (size: number, color = '#f4f4f4', font = FONT.caption): React.CSSProperties => ({
  position: 'absolute', left: 60, width: 960, textAlign: 'center', fontFamily: font, fontWeight: font === FONT.caption ? 800 : 400,
  fontSize: size, lineHeight: 1.25, color, textShadow: OUTLINE,
});
const fade = (t: number, a: number, b: number, f = 0.25) => interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);

// HauntedToons watermark: only the handle, small and faint (AGENTS.md retention rules: no promo look).
const Brand: React.FC = () => (
  <div style={{ position: 'absolute', top: 140, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 26, color: '#ffffff', opacity: 0.3, textShadow: OUTLINE, letterSpacing: 1 }}>
    @hauntedtoons.horror
  </div>
);

const Phere: React.FC<{ top: number; opacity: number; size?: number; n: string }> = ({ top, opacity, size = 64, n }) => (
  <div style={{ position: 'absolute', top, width: 1080, display: 'flex', justifyContent: 'center', opacity }}>
    <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: size, color: '#fff', padding: '8px 40px', borderRadius: 18, border: `4px solid ${RED}`, background: 'rgba(120,10,16,0.55)', textShadow: OUTLINE }}>
      🔴 {n}
    </div>
  </div>
);

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  // Frame 0 (and the loop seam, red line not yet in, so the seam matches frame 0): this part's hook, big.
  {
    const hkEnd = s('u2-hook').end;
    const hk = t < K.end ? interpolate(t, [hkEnd + 0.2, hkEnd + 0.5], [1, 0], clamp) : prog(t, END - LOOP, END - 0.2);
    if (hk > 0) {
      const pop = w('u2-hook', 'उसी');
      const red = t < K.end ? interpolate(t, [pop - 0.05, pop + 0.12], [0, 1], clamp) : 0;
      els.push(
        <div key="hk" style={{ position: 'absolute', top: 400, left: 60, width: 960, opacity: hk }}>
          <div style={{ ...text(84, '#f4f4f4', FONT.title), position: 'relative', left: 0 }}>आप कभी नींद में चले हो?</div>
          <div style={{ ...text(100, RED, FONT.title), position: 'relative', left: 0, marginTop: 14, opacity: red, textShadow: redGlow, transform: `scale(${1.2 - 0.2 * red})` }}>उसी चौराहे तक।</div>
        </div>,
      );
    }
  }
  const recap = fade(t, 0.05, K.hook, 0.3);
  if (recap > 0) els.push(<div key="rc" style={{ ...text(40, '#cfd8e6'), top: 230, opacity: recap }}>पिछले भाग में…</div>);
  if (t >= K.title && t < K.haldi) {
    const a = (d: number) => interpolate(t, [K.title + d, K.title + d + 0.35], [0, 1], clamp) * interpolate(t, [K.haldi - 0.3, K.haldi], [1, 0], clamp);
    els.push(
      <div key="t2" style={{ ...text(230, '#f4f4f4', FONT.title), top: 400, opacity: a(0), transform: `scale(${1 + (1 - a(0)) * 0.15})` }}>उतारा</div>,
      <div key="t3" style={{ ...text(64, '#ff3b3b'), top: 720, opacity: a(0.3), textShadow: redGlow }}>PART 2</div>,
      <Phere key="t4" top={830} opacity={a(0.55)} size={56} n="फेरा 1/7" />,
    );
  }
  const nm = fade(t, K.name, K.name + 1.8, 0.2);
  if (nm > 0) els.push(<div key="nm" style={{ ...text(150, RED, FONT.title), top: 360, opacity: nm, textShadow: redGlow }}>गुड्डी</div>);
  // The count as it stands (1/7) on Dadi's rule and again as he ties himself down: a clock for the middle,
  // so "और इस बार… तीन फेरे" lands as a jump. The title shows the starting count, never the part's result.
  const clock = Math.max(fade(t, s('u2-dadi2').start, K.wrist + 0.8, 0.25), fade(t, K.rope, K.aangan, 0.25));
  if (clock > 0) els.push(<Phere key="pc" top={300} opacity={clock} size={58} n="फेरा 1/7" />);
  const ph = fade(t, K.count, K.house, 0.2);
  if (ph > 0) els.push(<Phere key="ph" top={300} opacity={ph} size={76 + (1 - prog(t, K.count, K.count + 0.3)) * 24} n="फेरे 3/7" />);
  if (t >= K.end) {
    const out = 1 - prog(t, END - LOOP - 0.4, END - LOOP);
    const a = (d: number, len = 0.5) => interpolate(t, [K.end + d, K.end + d + len], [0, 1], clamp) * out;
    els.push(
      <div key="e1" style={{ ...text(84, '#f4f4f4', FONT.title), top: 360, opacity: a(0.1) }}>गुड्डी को सब<br />पता था?</div>,
      <div key="e3" style={{ ...text(52), top: 620, opacity: a(1.0) }}>कमेंट करो 👇</div>,
      <Phere key="e4" top={760} opacity={a(1.6)} size={58} n="फेरे 3/7" />,
      <div key="nx" style={{ position: 'absolute', top: 880, left: 60, width: 960, opacity: a(1.9) }}>
        <div style={{ ...text(68, RED, FONT.title), position: 'relative', left: 0, textShadow: redGlow }}>PART 3 में…</div>
        <div style={{ ...text(66, '#f4f4f4', FONT.title), position: 'relative', left: 0, marginTop: 4 }}>बला उतारी किसने?</div>
      </div>,
      <div key="e5" style={{ ...text(78), top: 1170, opacity: a(2.4) }}>@hauntedtoons.horror</div>,
      <div key="e5b" style={{ ...text(42, '#cfd8e6'), top: 1262, opacity: a(2.4) }}><span style={{ color: '#ff4a4a' }}>▶</span> YouTube · Instagram</div>,
      <div key="e6" style={{ position: 'absolute', top: 1350, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(2.8) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 50, color: '#fff', padding: '12px 40px', border: `4px solid ${RED}`, background: 'rgba(208,32,42,0.25)', transform: `scale(${1 + Math.sin(t * 5) * 0.03})`, textShadow: OUTLINE }}>
          FOLLOW करो · ताकि PART 3 मिस न हो
        </div>
      </div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<Brand /></AbsoluteFill>;
};

// Day scenes inside the first 30 s are graded down (AGENTS.md rule 5: no bright, cheerful frames early).
// The wrist close-up sits on a bright beige ground (luma ~121): dark too, so it does not flash after the haldi.
const grade = (t: number) => (t >= K.haldi && t < K.pillow ? 'brightness(0.42) saturate(0.45)' : t >= K.pillow && t < K.wrist ? 'brightness(0.62) saturate(0.7)' : t >= K.wrist && t < K.cross ? 'brightness(0.4) saturate(0.6)' : t >= K.cross && t < K.rope ? 'brightness(0.56) saturate(0.7)' : t >= K.house && t < K.close ? 'brightness(0.45) saturate(0.6)' : t >= K.close && t < K.jump ? 'brightness(0.8) saturate(0.85)' : 'none');

// ---------- Composition ----------

export const S5Part2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const jolt = (t >= K.recapLaugh && t < K.recapLaugh + 0.4) || (t >= K.over && t < K.over + 0.5) || (t >= K.jump && t < K.jump + 0.5);
  const shake = jolt ? 28 : t >= K.thaap && t < K.dawn ? 3.5 : 2.5;
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <Flicker amount={0.04}>
        <Camera progress={0} zoom={[1.03, 1.03]} shake={shake}>
          <AbsoluteFill style={{ filter: grade(t) }}>
            <svg width={1080} height={1920} viewBox="0 0 1080 1920"><Shot t={t} /></svg>
          </AbsoluteFill>
        </Camera>
      </Flicker>
      <ColorFlash t={t} at={K.recapLaugh} color={RED} peak={0.5} dur={0.4} />
      <ColorFlash t={t} at={K.title} color={RED} peak={0.4} dur={0.35} />
      <ColorFlash t={t} at={K.over} color={RED} peak={0.6} dur={0.45} />
      <ColorFlash t={t} at={K.jump} color={RED} peak={0.6} dur={0.45} />
      <Vignette strength={0.85} />
      <Grain opacity={0.08} />
      <Overlays t={t} />
      {!(t >= K.title && t < K.haldi) && t < K.end ? <Captions t={t} tl={tl} hidden={['u2-hook']} top={1250} /> : null}
      <SoundDesign />
    </AbsoluteFill>
  );
};
