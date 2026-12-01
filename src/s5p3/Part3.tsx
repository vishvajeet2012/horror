// उतारा — PART 3 "गुड्डी" (HauntedToons). Recap: "शुक्रिया भैया।". Hook: "जिसकी बला उतारी जाती है… उसे पता होता
// है?" over the doll. Two more nights — फेरे 5/7. On the rooftop at dusk Guddi cries: six months of walking
// to the peepal in her sleep, singing in someone else's voice, until Maa went to the Ojha; she won't
// meet his eyes about the window. The Ojha's broken temple: "ये उतारा मैंने ही बाँधा था… किसके कहने पर…
// वो मत पूछ।" The ash circle, seven lemons turning black around him; "बला वहीं लौटती है… जहाँ से उतारी गई…
// जिन—" — the voice breaks, the head drops, comes up with white eyes, and she hums through him, grips the
// chunri bruise, cries, laughs ⚡. Light again: the Ojha out cold, an alta footprint in the ash. At home,
// Bua's thaali: the black thread, one ghungroo missing. Bua in the doorway: "खाना खा ले, अंकित। रात
// लंबी है।" — her ghoonghat on the stairs behind her ⚡.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S5P3.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { RED } from '../lib/ut';
import { BareFeet, Black, EndBg, PrintCircle, TitleBg, UtaaraClose } from '../lib/ut-p1';
import { GuddiWindow, WristMark } from '../lib/ut-p2';
import { AshCircle, BuaDoor, OjhaClose, OjhaJump, RoofAnkit, RoofGuddi, TempleDusk, Thaali, WristGrab } from '../lib/ut-p3';

const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg, w = tl.word;
const END = tl.duration;
const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const LOOP = 0.6; // last seconds: fade back into the frame-0 shot (loop seam, AGENTS.md retention rules)
const talkOf = (t: number, ...ids: string[]) => (ids.some((id) => t >= s(id).start && t < s(id).end) ? 1 : 0);

const K = {
  hook: s('u3-hook').start - 0.4,
  title: s('u3-hook').end + 0.4,
  nights: s('u3-raatein').start - 0.3,
  wrist: w('u3-raatein', 'मेरी आँख'),
  count: s('u3-raatein').end + 0.2,
  roof: s('u3-guddi1').start - 0.4,
  ankit: s('u3-theek').start - 0.3,
  nazar: s('u3-nazar').start,
  away: w('u3-nazar', 'वो नज़र'),
  temple: s('u3-mandir').start - 0.6,
  ojha: s('u3-ojha1').start - 0.3,
  circle: s('u3-ojha2').start - 0.2,
  lemons: s('u3-ojha2').end + 0.6,
  lemonsDone: s('u3-nimbu').end,
  chant: s('u3-niyam').start - 0.3,
  cut: s('u3-niyam').end,
  drop: s('u3-niyam').end + 0.3,
  rise: s('u3-gun').start - 0.6,
  grab: s('u3-rona').start - 0.2,
  jump: s('u3-hansi').start,
  jumpEnd: s('u3-hansi').start + 1.0,
  after: s('u3-behosh').start - 1.6,
  thaali: s('u3-thaali').start - 0.5,
  missing: w('u3-thaali', 'घुँघरू ग़ायब'),
  door: s('u3-bua').start - 2.2,
  stairs: s('u3-bua').end + 1.4,
  stairsEnd: s('u3-bua').end + 2.2,
  end: s('u3-cta').start - 0.6,
};
const LEMONS = Array.from({ length: 7 }).map((_, i) => K.lemons + (i / 6) * (K.lemonsDone - K.lemons - 0.4));

// ---------- Picture ----------

const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t < K.hook) return <GuddiWindow t={t} talk={talkOf(t, 'u3-recap')} back={0} show={0} />;
  if (t < K.title) return <UtaaraClose t={t} focus={2 + prog(t, K.hook, K.title) * 0.9} />;
  if (t < K.nights) return <TitleBg t={t} p={prog(t, K.title, K.nights)} />;
  if (t < K.wrist) return <BareFeet t={t} />;
  if (t < K.count) return <WristMark t={t} p={prog(t, K.wrist, K.count)} />;
  if (t < K.roof) return <PrintCircle t={t} rise={prog(t, K.count, K.roof)} arc={1} />;
  if (t < K.ankit) return <RoofGuddi t={t} talk={talkOf(t, 'u3-guddi1', 'u3-guddi2')} turn={0} />;
  if (t < K.nazar) return <RoofAnkit t={t} />;
  if (t < K.temple) return <RoofGuddi t={t} talk={0} turn={prog(t, K.away, K.away + 1.4)} />;
  if (t < K.ojha) return <TempleDusk t={t} p={prog(t, K.temple, K.ojha)} />;
  if (t < K.circle) return <OjhaClose t={t} talk={talkOf(t, 'u3-ojha1')} />;
  if (t < K.chant) {
    const black = LEMONS.reduce((n, at) => n + prog(t, at, at + 0.35), 0);
    return <AshCircle t={t} black={black} dark={0} />;
  }
  if (t < K.drop) return <OjhaClose t={t} talk={talkOf(t, 'u3-niyam')} z={1 + prog(t, K.chant, K.cut) * 0.25} />;
  if (t < K.grab) {
    const drop = t < K.rise ? prog(t, K.drop, K.drop + 0.35) : 1 - prog(t, K.rise, K.rise + 0.6);
    return <OjhaClose t={t} talk={talkOf(t, 'u3-gun') * 0.4} possessed={t >= K.rise ? 1 : 0} drop={drop} z={1.25} />;
  }
  if (t < K.jump) return <WristGrab t={t} />;
  if (t < K.jumpEnd) return <OjhaJump t={t} p={prog(t, K.jump, K.jumpEnd)} />;
  if (t < K.after) return <Black />;
  if (t < K.thaali) return <AshCircle t={t} black={7} dark={0.5 - prog(t, K.after, K.after + 2) * 0.3} ankit={false} after={prog(t, K.after, K.after + 1.5)} />;
  if (t < K.door) return <Thaali t={t} zoom={prog(t, K.missing - 0.3, K.missing + 0.9)} />;
  if (t < K.stairs) return <BuaDoor t={t} talk={talkOf(t, 'u3-bua')} show={0} p={prog(t, K.door, K.stairs)} />;
  if (t < K.stairsEnd) return <BuaDoor t={t} talk={0} show={1} p={1} />;
  if (t < K.end) return <Black />;
  // Loop: the last beat is frame 0 again, so the reel flows straight back into its start.
  if (t >= END - LOOP) return (
    <g>
      <GuddiWindow t={t} talk={0} back={0} show={0} />
      <rect width={1080} height={1920} fill="#05070c" opacity={1 - prog(t, END - LOOP, END - 0.2)} />
    </g>
  );
  return <EndBg t={t} />;
};

// ---------- Sound ----------

// Every bed cuts out at "जिन—" and stays out while the Ojha's head hangs.
const hush = (t: number) => interpolate(t, [K.cut - 0.05, K.cut, K.rise, K.rise + 1.5], [1, 0, 0, 1], clamp);
const duck = (t: number) => {
  let d = 1;
  for (const g of tl.segments) if (!g.overlay) d = Math.min(d, interpolate(t, [g.start - 0.15, g.start, g.end, g.end + 0.3], [1, 0.55, 0.55, 1], clamp));
  return d;
};

const Cue: React.FC<{ src: string; at: number; until?: number; vol?: number; fadeIn?: number; fadeOut?: number; loop?: boolean; bed?: boolean; quiet?: boolean }> = ({
  src, at, until, vol = 1, fadeIn = 0, fadeOut = 0, loop, bed, quiet,
}) => {
  const { fps } = useVideoConfig();
  const dur = until !== undefined ? Math.max(1, Math.round((until - at) * fps)) : undefined;
  const volume = (f: number) => {
    const local = f / fps, tAbs = at + local;
    let v = vol;
    if (bed) v *= duck(tAbs);
    if (quiet) v *= hush(tAbs);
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
const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {tl.segments.map((g) => (
        <Sequence key={g.id} from={Math.round(g.start * fps)} durationInFrames={Math.ceil(g.fileDuration * fps) + 3} layout="none" name={g.id}>
          <Html5Audio src={staticFile(g.file)} />
        </Sequence>
      ))}
      {/* Recap; the doll. */}
      <Cue bed src="sound/drones/low-drone-loop.wav" at={0} until={K.hook} vol={0.18} loop />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={s('u3-recap').end + 0.1} vol={0.4} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.hook} until={K.title} vol={0.25} loop fadeIn={0.5} />
      <Cue src="soundeffect/human/single-heartbeat.mp3" at={K.hook + 1.6} vol={0.45} />
      {/* Title. */}
      <Cue src="soundeffect/risers/reverse-riser.wav" at={K.title - 1.1} vol={0.35} />
      <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={K.title} vol={0.55} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.title} vol={0.5} />
      <Cue src={`${F}temple-bell.wav`} at={K.title + 0.2} until={K.nights} vol={0.3} fadeOut={0.6} />
      {/* Two more nights. */}
      <Cue bed src="sound/ambience/scary-wind.mp3" at={K.nights} until={K.roof} vol={0.25} fadeIn={0.4} fadeOut={0.4} />
      <Cue src="soundeffect/human/single-heartbeat.mp3" at={K.count} vol={0.5} />
      {/* The rooftop at dusk. */}
      <Cue src={`${F}crow-caw.mp3`} at={K.roof + 0.3} vol={0.25} />
      <Cue bed src="sound/ambience/bazaar-crowd.mp3" at={K.roof} until={K.temple} vol={0.08} fadeIn={0.6} fadeOut={0.6} />
      <Cue bed src="sound/ambience/soft-wind-interior.mp3" at={K.roof} until={K.temple} vol={0.18} fadeIn={0.6} fadeOut={0.6} />
      <Cue bed src="sound/music/best1.mp3" at={K.roof} until={K.temple + 1} vol={0.13} fadeIn={1.2} fadeOut={1} />
      {/* The Ojha's temple: his dhuni, a bell, crickets. */}
      <Cue bed quiet src={`${F}dhuni-fire.wav`} at={K.temple} until={K.jump} vol={0.4} loop fadeIn={0.6} />
      <Cue bed quiet src="sound/ambience/night-crickets-loop.mp3" at={K.temple} until={K.chant} vol={0.18} fadeIn={0.6} fadeOut={0.2} />
      <Cue src={`${F}temple-bell.wav`} at={K.temple + 0.4} until={K.temple + 3} vol={0.25} fadeOut={1} />
      <Cue bed quiet src="sound/drones/suspense-mystery-bass.mp3" at={K.circle} until={K.cut} vol={0.22} fadeIn={1} />
      {/* The lemons turning black, one by one. */}
      {LEMONS.map((at, i) => <Cue key={`l${i}`} src={`${F}nimbu-chat.wav`} at={at} vol={0.55 + i * 0.05} />)}
      <Cue quiet src="soundeffect/human/slow-heartbeat.mp3" at={K.lemons} until={K.cut} vol={0.3} fadeIn={0.6} />
      {/* "जिन—": everything stops. The head drops… and comes back up. */}
      <Cue src="soundeffect/human/tinnitus-ring.wav" at={K.cut} until={K.rise + 0.4} vol={0.06} fadeIn={0.4} fadeOut={0.3} />
      <Cue src={`${F}neck-creak.wav`} at={K.drop} vol={0.45} />
      <Cue src={`${F}neck-creak.wav`} at={K.rise} vol={0.5} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={K.rise + 0.5} vol={0.45} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.rise} until={K.jump} vol={0.25} loop fadeIn={1} fadeOut={0.1} />
      {/* ⚡ Her laugh through him; the diya dies. */}
      <Cue src="soundeffect/risers/flame-out-swoosh.mp3" at={K.jump - 0.1} vol={0.55} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.jump} until={K.jump + 1} vol={0.95} fadeOut={0.5} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.jump} vol={0.85} />
      {/* After: embers. */}
      <Cue bed src={`${F}dhuni-fire.wav`} at={K.after} until={K.thaali} vol={0.15} loop fadeIn={1.5} fadeOut={0.4} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={w('u3-behosh', 'एक आलता')} vol={0.4} />
      {/* Home: the thaali, the missing ghungroo. */}
      <Cue bed src="sound/ambience/night-crickets-loop.mp3" at={K.thaali} until={K.stairs} vol={0.18} fadeIn={0.5} fadeOut={0.3} />
      <Cue src={`${F}ghunghroo-chhan.wav`} at={K.thaali + 0.3} vol={0.4} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={K.missing} vol={0.45} />
      {/* Bua at the door. */}
      <Cue src={`${F}creaky-door-open.mp3`} at={K.door + 0.2} vol={0.4} />
      <Cue bed src="sound/drones/suspense-mystery-bass.mp3" at={K.door} until={K.stairs} vol={0.22} fadeIn={1} fadeOut={0.1} />
      <Cue src={`${F}payal.wav`} at={K.stairs - 0.6} until={K.stairs - 0.1} vol={0.35} fadeOut={0.15} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.stairs} until={K.stairs + 1} vol={0.95} fadeOut={0.5} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.stairs} vol={0.9} />
      <Cue src="soundeffect/glitch/short-impact-static.mp3" at={K.stairsEnd} vol={0.5} />
      {/* End card; the bell again. */}
      <Cue bed src="sound/music/best2.mp3" at={K.end} until={END} vol={0.2} fadeIn={1} fadeOut={1.2} />
      <Cue src={`${F}temple-bell.wav`} at={END - 1.4} until={END} vol={0.3} />
      {/* Loop seam: frame 0's bed comes back under the last beat. */}
      <Cue src="sound/drones/low-drone-loop.wav" at={END - LOOP - 0.3} until={END} vol={0.18} loop fadeIn={0.4} />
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
    const hkEnd = s('u3-hook').end;
    const hk = t < K.end ? interpolate(t, [hkEnd + 0.2, hkEnd + 0.5], [1, 0], clamp) : prog(t, END - LOOP, END - 0.2);
    if (hk > 0) {
      const pop = w('u3-hook', 'उसे');
      const red = t < K.end ? interpolate(t, [pop - 0.05, pop + 0.12], [0, 1], clamp) : 0;
      els.push(
        <div key="hk" style={{ position: 'absolute', top: 400, left: 60, width: 960, opacity: hk }}>
          <div style={{ ...text(84, '#f4f4f4', FONT.title), position: 'relative', left: 0 }}>जिसकी बला उतारी जाती है…</div>
          <div style={{ ...text(100, RED, FONT.title), position: 'relative', left: 0, marginTop: 14, opacity: red, textShadow: redGlow, transform: `scale(${1.2 - 0.2 * red})` }}>उसे पता होता है?</div>
        </div>,
      );
    }
  }
  const recap = fade(t, 0.05, K.hook, 0.3);
  if (recap > 0) els.push(<div key="rc" style={{ ...text(40, '#cfd8e6'), top: 230, opacity: recap }}>पिछले भाग में…</div>);
  if (t >= K.title && t < K.nights) {
    const a = (d: number) => interpolate(t, [K.title + d, K.title + d + 0.35], [0, 1], clamp) * interpolate(t, [K.nights - 0.3, K.nights], [1, 0], clamp);
    els.push(
      <div key="t2" style={{ ...text(230, '#f4f4f4', FONT.title), top: 400, opacity: a(0), transform: `scale(${1 + (1 - a(0)) * 0.15})` }}>उतारा</div>,
      <div key="t3" style={{ ...text(64, '#ff3b3b'), top: 720, opacity: a(0.3), textShadow: redGlow }}>PART 3</div>,
      <Phere key="t4" top={830} opacity={a(0.55)} size={56} n="फेरे 3/7" />,
    );
  }
  const ph = fade(t, K.count, K.roof, 0.2);
  if (ph > 0) els.push(<Phere key="ph" top={300} opacity={ph} size={76 + (1 - prog(t, K.count, K.count + 0.3)) * 24} n="फेरे 5/7" />);
  const jin = fade(t, K.cut - 0.1, K.rise - 0.3, 0.1);
  if (jin > 0) els.push(<div key="jin" style={{ ...text(150, RED, FONT.title), top: 380, opacity: jin, textShadow: redGlow }}>जिन—</div>);
  if (t >= K.end) {
    const out = 1 - prog(t, END - LOOP - 0.4, END - LOOP);
    const a = (d: number, len = 0.5) => interpolate(t, [K.end + d, K.end + d + len], [0, 1], clamp) * out;
    els.push(
      <div key="e1" style={{ ...text(84, '#f4f4f4', FONT.title), top: 360, opacity: a(0.1) }}>उतारा किसने<br />रखा था?</div>,
      <div key="e3" style={{ ...text(52), top: 620, opacity: a(1.0) }}>कमेंट करो 👇</div>,
      <Phere key="e4" top={760} opacity={a(1.6)} size={58} n="फेरे 5/7" />,
      <div key="nx" style={{ position: 'absolute', top: 880, left: 60, width: 960, opacity: a(1.9) }}>
        <div style={{ ...text(68, RED, FONT.title), position: 'relative', left: 0, textShadow: redGlow }}>PART 4 में…</div>
        <div style={{ ...text(66, '#f4f4f4', FONT.title), position: 'relative', left: 0, marginTop: 4 }}>बुआ का सच</div>
      </div>,
      <div key="e5" style={{ ...text(78), top: 1170, opacity: a(2.4) }}>@hauntedtoons.horror</div>,
      <div key="e5b" style={{ ...text(42, '#cfd8e6'), top: 1262, opacity: a(2.4) }}><span style={{ color: '#ff4a4a' }}>▶</span> YouTube · Instagram</div>,
      <div key="e6" style={{ position: 'absolute', top: 1350, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(2.8) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 50, color: '#fff', padding: '12px 40px', border: `4px solid ${RED}`, background: 'rgba(208,32,42,0.25)', transform: `scale(${1 + Math.sin(t * 5) * 0.03})`, textShadow: OUTLINE }}>
          FOLLOW करो · ताकि PART 4 मिस न हो
        </div>
      </div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<Brand /></AbsoluteFill>;
};

// Day scenes inside the first 30 s are graded down (AGENTS.md rule 5: no bright, cheerful frames early).
// Also the doll close-up under the hook (luma ~65) and the wrist close-up at 10-12 s (bright beige, luma ~122).
// Bua at the door (luma ~92 in the first cut) graded down too.
const grade = (t: number) => (t < K.hook || t >= END - LOOP ? 'brightness(0.7) saturate(0.75)' : t < K.title ? 'brightness(0.72) saturate(0.8)' : t >= K.wrist && t < K.count ? 'brightness(0.4) saturate(0.6)' : t >= K.roof && t < K.temple ? 'brightness(0.85) saturate(0.85)'  : t >= K.thaali && t < K.door ? 'brightness(0.5) saturate(0.7)' : t >= K.door && t < K.end ? 'brightness(0.6) saturate(0.75)' : 'none');

// ---------- Composition ----------

export const S5Part3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const jolt = (t >= K.jump && t < K.jump + 0.5) || (t >= K.stairs && t < K.stairs + 0.5);
  const shake = jolt ? 28 : t >= K.rise && t < K.jump ? 5 : t >= K.circle && t < K.cut ? 3.5 : 2.5;
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <Flicker amount={0.04}>
        <Camera progress={0} zoom={[1.03, 1.03]} shake={shake}>
          <AbsoluteFill style={{ filter: grade(t) }}>
            <svg width={1080} height={1920} viewBox="0 0 1080 1920"><Shot t={t} /></svg>
          </AbsoluteFill>
        </Camera>
      </Flicker>
      <ColorFlash t={t} at={K.title} color={RED} peak={0.4} dur={0.35} />
      <ColorFlash t={t} at={K.rise + 0.5} color="#ffffff" peak={0.25} dur={0.2} />
      <ColorFlash t={t} at={K.jump} color={RED} peak={0.6} dur={0.45} />
      <ColorFlash t={t} at={K.stairs} color={RED} peak={0.6} dur={0.45} />
      <Vignette strength={0.85} />
      <Grain opacity={0.08} />
      <Overlays t={t} />
      {!(t >= K.title && t < K.nights) && t < K.end ? <Captions t={t} tl={tl} hidden={['u3-hook']} top={1250} /> : null}
      <SoundDesign />
    </AbsoluteFill>
  );
};
