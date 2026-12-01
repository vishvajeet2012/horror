// उतारा — PART 4 "बुआ" (HauntedToons). Recap: Bua in the doorway, "खाना खा ले, अंकित। रात लंबी है।" — her
// ghoonghat on the stairs ⚡. Hook: "अपनों पर कितना भरोसा है आपको?" over the family photo, the glass cracking
// across Bua's face. The kitchen: "हाँ बुआ… उतारा आपने रखा था?" — her hands stop in the dough; she cries:
// the Ojha said someone had to cross it, it's her daughter's wedding; the last bus was why; "मुझे माफ़ कर
// देना।" Night: Guddi at his door — it wasn't her at the window, she was asleep by Dadi; "ये मेरी बला है,
// भैया। मुझे वापस दे दो।" — he closes her hands and sends her back; at the door she looks past him, afraid.
// The scent of henna fills the room; he can't move, only his eyes; a payal inside the room; she sits at
// his feet painting alta on them; humming, a sob, a laugh — the veil lifts on a smile like Bua's ⚡.
// Morning: alta on his soles, the welt on his wrist — फेरे 6/7; tonight Guddi's pheras… and his seventh.
// The mandap going up; Bua doesn't look at him.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S5P4.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { RED } from '../lib/ut';
import { Black, EndBg, TitleBg } from '../lib/ut-p1';
import { BuaDoor } from '../lib/ut-p3';
import {
  AltaFeet, AltaPOV, AltaRoom, AnkitNight, BuaGrin, FamilyPhoto, FrozenFace, GhoonghatLift, GuddiDoor, HandsClose, Kitchen, KitchenAnkit,
  MandapPrep, MorningFeet, WristLine,
} from '../lib/ut-p4';

const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg, w = tl.word;
const END = tl.duration;
const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const LOOP = 0.6; // last seconds: fade back into the frame-0 shot (loop seam, AGENTS.md retention rules)
const talkOf = (t: number, ...ids: string[]) => (ids.some((id) => t >= s(id).start && t < s(id).end) ? 1 : 0);

const K = {
  stairs: s('u4-recap').end + 0.7,
  stairsEnd: s('u4-recap').end + 1.4,
  hook: s('u4-hook').start - 0.6,
  crack: w('u4-hook', 'भरोसा'),
  title: s('u4-hook').end + 0.35,
  kitchen: s('u4-sawaal').start - 0.5,
  ask: w('u4-sawaal', 'उतारा') - 0.1,
  stop: s('u4-sawaal').end + 0.3,
  handsStop: s('u4-sawaal').end + 0.7,
  face: s('u4-bua1').start - 0.2,
  bus: s('u4-bus').start - 0.2,
  maafi: s('u4-maafi').start - 0.3,
  guddi: s('u4-guddi1').start - 1.2,
  kisne: s('u4-kisne').start - 0.2,
  reach: s('u4-guddi2').start - 1.2,
  plead: w('u4-guddi2', 'मुझे वापस') - 0.1,
  close: s('u4-behen').start - 0.2,
  leave: s('u4-behen').end + 0.3,
  night: s('u4-khushboo').start - 0.6,
  frozen: s('u4-laqwa').start - 1.2,
  pov: s('u4-alta').start - 2.0,
  feet: w('u4-alta', 'आलता') - 0.1,
  pov2: s('u4-gun').start + 1.5,
  rise: s('u4-rona').start,
  lift: s('u4-hansi').start,
  jump: s('u4-hansi').start + 1.5,
  jumpEnd: s('u4-hansi').start + 2.1,
  morning: s('u4-phere').start - 3.2,
  wrist: s('u4-phere').start - 1.4,
  mandap: w('u4-phere', 'और आज'),
  end: s('u4-cta').start - 0.6,
};

// ---------- Picture ----------

const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t < K.stairs) return <BuaDoor t={t} talk={talkOf(t, 'u4-recap')} show={0} p={prog(t, 0, K.stairs)} />;
  if (t < K.stairsEnd) return <BuaDoor t={t} talk={0} show={1} p={1} />;
  if (t < K.hook) return <Black />;
  if (t < K.title) return <FamilyPhoto t={t} p={prog(t, K.hook, K.title)} crack={prog(t, K.crack, K.crack + 0.5)} />;
  if (t < K.kitchen) return <TitleBg t={t} p={prog(t, K.title, K.kitchen)} />;
  if (t < K.ask) return <Kitchen t={t} knead={1} />;
  if (t < K.stop) return <KitchenAnkit t={t} talk={talkOf(t, 'u4-sawaal')} />;
  // Her hands stop in the dough.
  if (t < K.face) return <Kitchen t={t} knead={1 - prog(t, K.handsStop - 0.15, K.handsStop + 0.1)} z={1.7} zx={640} zy={1640} />;
  if (t < K.bus) {
    const cry = prog(t, s('u4-bua1').start + 1.2, s('u4-bua2').start);
    return <Kitchen t={t} knead={0} talk={talkOf(t, 'u4-bua1', 'u4-bua2')} cry={cry} tears={cry} look={0} lookY={t < s('u4-bua2').start ? 0.5 : 0} z={1.45 + prog(t, K.face, K.bus) * 0.25} zx={600} zy={820} />;
  }
  if (t < K.maafi) return <KitchenAnkit t={t} talk={talkOf(t, 'u4-bus')} />;
  if (t < K.guddi) return <Kitchen t={t} knead={0} talk={talkOf(t, 'u4-maafi') * 0.5} cry={1} tears={1} look={0.35} lookY={0.9} z={1.8} zx={600} zy={820} />;
  if (t < K.kisne) return <GuddiDoor t={t} talk={talkOf(t, 'u4-guddi1')} cry={0.45} />;
  if (t < K.reach) return <AnkitNight t={t} talk={talkOf(t, 'u4-kisne')} look={0.3} />;
  if (t < K.plead) return <HandsClose t={t} p={0} />;
  if (t < K.close) return <GuddiDoor t={t} talk={talkOf(t, 'u4-guddi2')} cry={1} />;
  if (t < K.leave) return <HandsClose t={t} p={prog(t, K.close + 0.3, K.close + 2.0)} />;
  // She goes… and stops at the door, looking at something behind him.
  if (t < K.night) return <GuddiDoor t={t} talk={0} cry={0.3} leave={prog(t, K.leave, K.leave + 1.0) * 0.6} fear={prog(t, K.leave + 1.0, K.leave + 1.6)} />;
  if (t < K.frozen) return <AltaRoom t={t} haze={prog(t, K.night + 0.5, K.night + 3)} p={prog(t, K.night, K.frozen)} />;
  if (t < K.pov) return <FrozenFace t={t} look={Math.sin(t * 5.5) * 0.9} />;
  if (t < K.feet) return <AltaPOV t={t} rise={0} paint={prog(t, K.pov, K.feet) * 0.15} />;
  if (t < K.pov2) return <AltaFeet t={t} paint={0.3 + prog(t, K.feet, K.pov2) * 0.7} />;
  if (t < K.lift) return <AltaPOV t={t} rise={prog(t, K.rise, K.lift)} paint={0.5 + prog(t, K.pov2, K.rise) * 0.35} />;
  if (t < K.jump) return <GhoonghatLift t={t} lift={0.25 + prog(t, K.lift, K.jump - 0.15) * 0.92} />;
  if (t < K.jumpEnd) return <BuaGrin t={t} />;
  if (t < K.morning) return <Black />;
  if (t < K.wrist) return <MorningFeet t={t} p={prog(t, K.morning, K.wrist)} />;
  if (t < K.mandap) return <WristLine t={t} mark={1} p={prog(t, K.wrist, K.mandap)} />;
  if (t < K.end) return <MandapPrep t={t} p={prog(t, K.mandap, K.end)} />;
  // Loop: the last beat is frame 0 again, so the reel flows straight back into its start.
  if (t >= END - LOOP) return (
    <g>
      <BuaDoor t={t} talk={0} show={0} p={0} />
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
// Her bangles with every push of the dough, until her hands stop.
const KNEAD = Array.from({ length: 8 }).map((_, i) => K.kitchen + 0.2 + i * 1.5).filter((a) => a < K.handsStop - 0.6);
// The payal, inside the room, slow, coming closer to the foot of his charpai.
const PAYAL = Array.from({ length: 8 }).map((_, i) => s('u4-khushboo').end + 0.9 + i * 0.95).filter((a) => a < K.pov);

const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {tl.segments.map((g) => (
        <Sequence key={g.id} from={Math.round(g.start * fps)} durationInFrames={Math.ceil(g.fileDuration * fps) + 3} layout="none" name={g.id}>
          <Html5Audio src={staticFile(g.file)} />
        </Sequence>
      ))}
      {/* Recap: Bua at the door; her ghoonghat on the stairs. */}
      <Cue bed src="sound/ambience/night-crickets-loop.mp3" at={0} until={K.stairs} vol={0.18} fadeOut={0.1} />
      <Cue bed src="sound/drones/suspense-mystery-bass.mp3" at={0} until={K.stairs} vol={0.2} fadeIn={0.5} fadeOut={0.1} />
      <Cue src={`${F}payal.wav`} at={K.stairs - 0.6} until={K.stairs - 0.1} vol={0.35} fadeOut={0.15} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.stairs} until={K.stairs + 1} vol={0.95} fadeOut={0.5} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.stairs} vol={0.85} />
      <Cue src="soundeffect/glitch/short-impact-static.mp3" at={K.stairsEnd} vol={0.5} />
      {/* Hook: the family photo; the glass cracks across her face. */}
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.hook} until={K.title} vol={0.25} loop fadeIn={0.5} />
      <Cue src="soundeffect/glitch/glass-crack.wav" at={K.crack} vol={0.5} />
      <Cue src="soundeffect/human/single-heartbeat.mp3" at={K.crack + 0.4} vol={0.45} />
      {/* Title. */}
      <Cue src="soundeffect/risers/reverse-riser.wav" at={K.title - 1.1} vol={0.35} />
      <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={K.title} vol={0.55} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.title} vol={0.5} />
      <Cue src={`${F}temple-bell.wav`} at={K.title + 0.2} until={K.kitchen} vol={0.3} fadeOut={0.6} />
      {/* The kitchen: the chulha, her bangles… her hands stop. */}
      <Cue bed src={`${F}dhuni-fire.wav`} at={K.kitchen} until={K.guddi} vol={0.3} loop fadeIn={0.4} fadeOut={0.5} />
      <Cue bed src="sound/ambience/night-crickets-loop.mp3" at={K.kitchen} until={K.guddi} vol={0.1} fadeIn={0.5} fadeOut={0.5} />
      {KNEAD.map((a, i) => <Cue key={`k${i}`} src={`${F}choodi.wav`} at={a} until={a + 0.7} vol={0.2} fadeOut={0.3} />)}
      <Cue src={`${F}choodi.wav`} at={K.handsStop - 0.15} until={K.handsStop + 0.4} vol={0.35} fadeOut={0.2} />
      <Cue src="soundeffect/human/single-heartbeat.mp3" at={K.handsStop + 0.35} vol={0.5} />
      <Cue bed src="sound/drones/suspense-mystery-bass.mp3" at={K.stop} until={K.face + 2} vol={0.2} fadeIn={0.5} fadeOut={1} />
      <Cue bed src="sound/music/best1.mp3" at={K.face} until={K.guddi + 1} vol={0.12} fadeIn={1.5} fadeOut={1} />
      {/* Guddi at his door, the house asleep; two seconds of nothing. */}
      <Cue bed src="sound/ambience/soft-wind-interior.mp3" at={K.guddi} until={K.night} vol={0.18} fadeIn={0.5} fadeOut={0.5} />
      <Cue bed src="sound/ambience/night-crickets-loop.mp3" at={K.guddi} until={K.night} vol={0.12} fadeIn={0.5} fadeOut={0.5} />
      <Cue src="soundeffect/human/tinnitus-ring.wav" at={s('u4-guddi1').end + 0.2} until={s('u4-kisne').start + 0.3} vol={0.05} fadeIn={0.5} fadeOut={0.3} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={s('u4-kisne').end + 0.1} vol={0.4} />
      <Cue bed src="sound/music/best1.mp3" at={K.reach} until={K.leave + 1} vol={0.12} fadeIn={1} fadeOut={1} />
      <Cue src="soundeffect/human/single-heartbeat.mp3" at={K.leave + 1.1} vol={0.55} />
      {/* The night: henna in the air; a payal inside the room; he can't move. */}
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.leave + 1} until={K.jump} vol={0.24} loop fadeIn={1.5} fadeOut={0.1} />
      <Cue bed src={`${F}diya-flame-flutter.wav`} at={K.night} until={K.frozen} vol={0.2} fadeOut={0.3} />
      <Cue src="soundeffect/human/slow-heartbeat.mp3" at={K.frozen} until={K.lift} vol={0.3} fadeIn={0.6} fadeOut={0.3} />
      {PAYAL.map((a, i) => <Cue key={`p${i}`} src={`${F}payal.wav`} at={a} until={a + 0.5} vol={0.14 + i * 0.04} fadeOut={0.15} />)}
      <Cue src={`${F}creaky-wood.mp3`} at={K.pov + 0.2} until={K.pov + 1.4} vol={0.3} fadeOut={0.4} />
      {/* She paints his feet. */}
      <Cue src={`${F}alta-brush.wav`} at={K.feet + 0.1} vol={0.55} />
      <Cue src={`${F}alta-brush.wav`} at={K.feet + 2.0} vol={0.5} />
      <Cue src={`${F}alta-brush.wav`} at={K.pov2 + 0.4} vol={0.3} />
      <Cue src="soundeffect/risers/suspense-swell.mp3" at={K.rise} until={K.jump} vol={0.3} fadeOut={0.2} />
      {/* ⚡ The smile; the lantern dies. */}
      <Cue src="soundeffect/risers/flame-out-swoosh.mp3" at={K.jump - 0.1} vol={0.55} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.jump} until={K.jump + 1} vol={0.95} fadeOut={0.5} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.jump} vol={0.9} />
      <Cue src="soundeffect/glitch/short-impact-static.mp3" at={K.jumpEnd} vol={0.5} />
      {/* Morning: the wedding house wakes; the mandap going up. */}
      <Cue src={`${F}crow-caw.mp3`} at={K.morning + 0.3} vol={0.25} />
      <Cue bed src="sound/ambience/bazaar-crowd.mp3" at={K.morning} until={K.end} vol={0.1} fadeIn={0.8} fadeOut={0.8} />
      <Cue src="soundeffect/human/single-heartbeat.mp3" at={K.wrist} vol={0.5} />
      <Cue bed src={`${F}dholak-beat.wav`} at={K.mandap} until={K.end} vol={0.16} fadeIn={0.5} fadeOut={0.6} />
      <Cue bed src="sound/drones/suspense-mystery-bass.mp3" at={K.mandap} until={K.end + 0.5} vol={0.2} fadeIn={1} fadeOut={0.5} />
      {/* End card; the bell again. */}
      <Cue bed src="sound/music/best2.mp3" at={K.end} until={END} vol={0.2} fadeIn={1} fadeOut={1.2} />
      <Cue src={`${F}temple-bell.wav`} at={END - 1.4} until={END} vol={0.3} />
      {/* Loop seam: frame 0's bed comes back under the last beat. */}
      <Cue src="sound/ambience/night-crickets-loop.mp3" at={END - LOOP - 0.3} until={END} vol={0.18} fadeIn={0.4} />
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
    const hkEnd = s('u4-hook').end;
    const hk = t < K.end ? interpolate(t, [hkEnd + 0.2, hkEnd + 0.5], [1, 0], clamp) : prog(t, END - LOOP, END - 0.2);
    if (hk > 0) {
      const pop = w('u4-hook', 'कितना');
      const red = t < K.end ? interpolate(t, [pop - 0.05, pop + 0.12], [0, 1], clamp) : 0;
      els.push(
        <div key="hk" style={{ position: 'absolute', top: 400, left: 60, width: 960, opacity: hk }}>
          <div style={{ ...text(84, '#f4f4f4', FONT.title), position: 'relative', left: 0 }}>अपनों पर…</div>
          <div style={{ ...text(100, RED, FONT.title), position: 'relative', left: 0, marginTop: 14, opacity: red, textShadow: redGlow, transform: `scale(${1.2 - 0.2 * red})` }}>कितना भरोसा है आपको?</div>
        </div>,
      );
    }
  }
  const recap = fade(t, 0.05, K.hook, 0.3);
  if (recap > 0) els.push(<div key="rc" style={{ ...text(40, '#cfd8e6'), top: 230, opacity: recap }}>पिछले भाग में…</div>);
  if (t >= K.title && t < K.kitchen) {
    const a = (d: number) => interpolate(t, [K.title + d, K.title + d + 0.35], [0, 1], clamp) * interpolate(t, [K.kitchen - 0.3, K.kitchen], [1, 0], clamp);
    els.push(
      <div key="t2" style={{ ...text(230, '#f4f4f4', FONT.title), top: 400, opacity: a(0), transform: `scale(${1 + (1 - a(0)) * 0.15})` }}>उतारा</div>,
      <div key="t3" style={{ ...text(64, '#ff3b3b'), top: 720, opacity: a(0.3), textShadow: redGlow }}>PART 4</div>,
      <Phere key="t4" top={830} opacity={a(0.55)} size={56} n="फेरे 5/7" />,
    );
  }
  const ph = fade(t, K.wrist, K.mandap, 0.2);
  if (ph > 0) els.push(<Phere key="ph" top={300} opacity={ph} size={76 + (1 - prog(t, K.wrist, K.wrist + 0.3)) * 24} n="फेरे 6/7" />);
  if (t >= K.end) {
    const out = 1 - prog(t, END - LOOP - 0.4, END - LOOP);
    const a = (d: number, len = 0.5) => interpolate(t, [K.end + d, K.end + d + len], [0, 1], clamp) * out;
    els.push(
      <div key="e1" style={{ ...text(80, '#f4f4f4', FONT.title), top: 340, opacity: a(0.1) }}>गुड्डी कहती है लौटा दूँ…<br />मैं क्या करूँ?</div>,
      <div key="e3" style={{ ...text(52), top: 620, opacity: a(1.0) }}>कमेंट करो 👇</div>,
      <Phere key="e4" top={760} opacity={a(1.6)} size={58} n="फेरे 6/7" />,
      <div key="nx" style={{ position: 'absolute', top: 880, left: 60, width: 960, opacity: a(1.9) }}>
        <div style={{ ...text(68, RED, FONT.title), position: 'relative', left: 0, textShadow: redGlow }}>PART 5 · आख़िरी भाग…</div>
        <div style={{ ...text(66, '#f4f4f4', FONT.title), position: 'relative', left: 0, marginTop: 4 }}>सातवाँ फेरा</div>
      </div>,
      <div key="e5" style={{ ...text(78), top: 1170, opacity: a(2.4) }}>@hauntedtoons.horror</div>,
      <div key="e5b" style={{ ...text(42, '#cfd8e6'), top: 1262, opacity: a(2.4) }}><span style={{ color: '#ff4a4a' }}>▶</span> YouTube · Instagram</div>,
      <div key="e6" style={{ position: 'absolute', top: 1350, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(2.8) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 50, color: '#fff', padding: '12px 40px', border: `4px solid ${RED}`, background: 'rgba(208,32,42,0.25)', transform: `scale(${1 + Math.sin(t * 5) * 0.03})`, textShadow: OUTLINE }}>
          FOLLOW करो · ताकि PART 5 मिस न हो
        </div>
      </div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<Brand /></AbsoluteFill>;
};

// The morning feet, wrist and mandap prep are daylit (luma ~112 in the first cut): graded down (AGENTS.md rule 12).
const grade = (t: number) => (t >= K.morning && t < K.end ? 'brightness(0.42) saturate(0.6)' : 'none');

// ---------- Composition ----------

export const S5Part4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const jolt = (t >= K.stairs && t < K.stairs + 0.5) || (t >= K.jump && t < K.jump + 0.5);
  const shake = jolt ? 28 : t >= K.frozen && t < K.jump ? 3.5 : 2.5;
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <Flicker amount={0.04}>
        <Camera progress={0} zoom={[1.03, 1.03]} shake={shake}>
          <AbsoluteFill style={{ filter: grade(t) }}>
            <svg width={1080} height={1920} viewBox="0 0 1080 1920"><Shot t={t} /></svg>
          </AbsoluteFill>
        </Camera>
      </Flicker>
      <ColorFlash t={t} at={K.stairs} color={RED} peak={0.6} dur={0.45} />
      <ColorFlash t={t} at={K.crack} color="#ffffff" peak={0.18} dur={0.2} />
      <ColorFlash t={t} at={K.title} color={RED} peak={0.4} dur={0.35} />
      <ColorFlash t={t} at={K.jump} color={RED} peak={0.6} dur={0.45} />
      <Vignette strength={0.85} />
      <Grain opacity={0.08} />
      <Overlays t={t} />
      {!(t >= K.title && t < K.kitchen) && t < K.end ? <Captions t={t} tl={tl} hidden={['u4-hook']} top={1250} /> : null}
      <SoundDesign />
    </AbsoluteFill>
  );
};
