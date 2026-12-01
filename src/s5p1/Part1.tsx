// उतारा — भाग 1/5 "चौराहा" (HauntedToons). Retention cut (Nov 2026, see AGENTS.md "Reel retention rules"):
// hook text + voice from frame 0, no "प्रस्तुत करता है", Bua's call on a dark phone (no bright day scenes),
// faint handle-only watermark, and a loop seam back into frame 0.
// Cold open at the utaara: "आपकी दादी-नानी ने भी कहा होगा…", the diya's
// flame bending with no wind. Bua insists Ankit take the last bus to Guddi's wedding; 11:45 on the
// highway, the mustard fields, the crossroads peepal and its bell ringing in still air; the utaara, the
// doll with real hair. Ma calls, he flinches, his foot breaks the pot, the diya dies, the crickets stop,
// a giggle from the tree. A payal behind him on the path; red footprints walking up out of nothing; the
// kundi. Dadi's lantern on the sindoor on his feet: "तूने उतारा लाँघा?". Asleep… awake under the peepal,
// barefoot, a red chunri on his wrist, a circle of his footprints and small alta-red ones — फेरा 1/7 — ⚡.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/S5P1.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { RED } from '../lib/ut';
import {
  BareFeet, Black, Canopy, ChunriWrist, DadiLantern, DarkCross, DoorKundi, EndBg, FeetSindoor, FieldWide, GhoonghatJump, Highway,
  HookUtaara, Kick, PathBehind, PathWalk, PeepalNear, PhoneRing, PrintCircle, SleepAnkit, TitleBg, TurnAnkit, UtaaraClose, WakePeepal,
  WalkPast, Zoom,
} from '../lib/ut-p1';

const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg, w = tl.word;
const END = tl.duration;
const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const ease = (p: number) => p * p * (3 - 2 * p);
const LOOP = 0.6; // last seconds: fade back into the frame-0 hook shot
const talkOf = (t: number, id: string) => (t >= s(id).start && t < s(id).end ? 1 : 0);

const K = {
  kabhi: w('u1-hook', 'कभी'),
  lean: s('u1-hook').end + 0.5,
  glint: w('u1-maine', 'फेरे'),
  // Retention cut (AGENTS.md rules): the rule card rides on "मैंने लाँघी थी…", the title is a short beat.
  rule: s('u1-maine').start + 0.15,
  title: s('u1-maine').end + 0.3,
  day: s('u1-shaadi').start - 0.3,
  call: s('u1-bua').start - 0.15,
  highway: s('u1-bus').start - 0.4,
  field: w('u1-bus', 'बीच में') - 0.1,
  peepal: s('u1-ghanti').start - 1.6,
  bell1: s('u1-ghanti').start - 1.1,
  bell2: w('u1-ghanti', 'एक घंटी'),
  close: s('u1-utaara').start - 0.3,
  f1: w('u1-utaara', 'सिंदूर'),
  f2: w('u1-utaara', 'और एक'),
  f3: w('u1-utaara', 'उसके बाल'),
  walk: s('u1-phone').start - 0.2,
  ring: s('u1-phone').end + 0.15,
  kick: s('u1-phone').end + 1.25,
  out: s('u1-phone').end + 1.75,
  canopy: s('u1-hansi').start - 0.4,
  path: s('u1-chup').end + 0.4,
  halt: s('u1-ruka').start - 0.6,
  stop: s('u1-ruka').start - 0.15,
  steps: s('u1-ruka').end + 0.3,
  run: s('u1-ruka').end + 1.5,
  bolt: s('u1-ruka').end + 2.1,
  dadi: w('u1-ghar', 'दादी') - 0.15,
  feet: w('u1-ghar', 'पैरों को') - 0.2,
  dadiClose: s('u1-dadi').start - 0.15,
  sleep: s('u1-raat').start - 0.6,
  wake: s('u1-aankh').start - 0.4,
  bare: w('u1-aankh', 'नंगे पैर') - 0.1,
  chunri: s('u1-chunri').start - 0.2,
  tug: w('u1-chunri', 'थामे'),
  prints: s('u1-nishaan').start - 0.2,
  counter: s('u1-nishaan').end + 0.2,
  jump: s('u1-hansi2').start,
  jumpEnd: s('u1-hansi2').start + 0.8,
  end: s('u1-cta').start - 0.6,
};

// ---------- Picture ----------

const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t < K.title) return <HookUtaara t={t} p={prog(t, 0, K.title)} lean={prog(t, K.lean, K.lean + 0.4)} glint={t >= K.glint ? 1 : 0} />;
  if (t < K.day) return <TitleBg t={t} p={prog(t, K.title, K.day)} />;
  // Bua's call stays in the dark: her name glowing on the phone, no bright wedding house or hostel room.
  if (t < K.call) return <Zoom z={1 + ease(prog(t, K.day, K.call)) * 0.08} cx={540} cy={960}><PhoneRing t={t} name="बुआ" /></Zoom>;
  if (t < K.highway) {
    const sec = Math.max(0, Math.floor(t - K.call));
    return <Zoom z={1.08 + ease(prog(t, K.call, K.highway)) * 0.12} cx={540} cy={900}><PhoneRing t={t} name="बुआ" live sub={`00:${String(sec).padStart(2, '0')}`} /></Zoom>;
  }
  if (t < K.field) return <Highway t={t} p={prog(t, K.highway, K.field)} />;
  if (t < K.peepal) return <FieldWide t={t} p={prog(t, K.field, K.peepal)} />;
  if (t < K.close) {
    const sw = Math.max(1 - prog(t, K.bell1, K.bell1 + 2.2), t >= K.bell2 ? 1 - prog(t, K.bell2, K.bell2 + 2) : 0) * (t >= K.bell1 ? 1 : 0);
    return <PeepalNear t={t} swing={sw} p={prog(t, K.peepal, K.close)} />;
  }
  if (t < K.walk) {
    const f = t < K.f1 ? 0 : t < K.f2 ? prog(t, K.f1, K.f1 + 0.9) : t < K.f3 ? 1 + prog(t, K.f2, K.f2 + 0.9) : 2 + prog(t, K.f3, K.f3 + 1.0);
    return <UtaaraClose t={t} focus={f} />;
  }
  if (t < K.ring) return <WalkPast t={t} p={prog(t, K.walk, K.ring)} />;
  if (t < K.kick) return <PhoneRing t={t} />;
  if (t < K.out + 0.1) return <Kick t={t} p={prog(t, K.kick, K.out)} />;
  if (t < K.canopy) return <DarkCross t={t} smoke={1 - prog(t, K.out, K.canopy + 1)} />;
  if (t < K.path) return <Canopy t={t} glimpse={prog(t, s('u1-hansi').start, s('u1-hansi').start + 1.8)} />;
  if (t < K.stop) return <PathWalk t={t} look={Math.sin(t * 1.5) > 0.3 ? -0.8 : 0.2} stop={prog(t, K.halt, K.stop)} />;
  if (t < K.run) return <PathBehind t={t} prints={prog(t, K.steps, K.run)} />;
  if (t < K.dadi) return <DoorKundi t={t} bolt={1 - prog(t, K.bolt - 0.3, K.bolt)} shake={t < K.run + 0.5 ? 0.6 : 0} />;
  if (t < K.feet) return <DadiLantern t={t} talk={0} down={0.7} />;
  if (t < K.dadiClose) return <FeetSindoor t={t} />;
  if (t < K.sleep) return <DadiLantern t={t} talk={talkOf(t, 'u1-dadi')} down={0} z={1.35} />;
  if (t < K.wake) return <SleepAnkit t={t} p={prog(t, K.sleep, K.wake)} />;
  if (t < K.bare) return <WakePeepal t={t} p={prog(t, K.wake, K.bare)} look={Math.sin(t * 2.2) * 0.8} />;
  if (t < K.chunri) return <BareFeet t={t} />;
  if (t < K.prints) return <ChunriWrist t={t} p={prog(t, K.chunri, K.tug)} tug={t >= K.tug ? Math.max(0, 1 - (t - K.tug) * 2) : 0} />;
  if (t < K.counter) return <PrintCircle t={t} rise={prog(t, K.prints, K.counter)} arc={0.25 + 0.75 * prog(t, K.prints, K.prints + 3.2)} />;
  if (t < K.jump) return <TurnAnkit t={t} p={prog(t, K.counter + 0.4, K.jump - 0.1)} />;
  if (t < K.jumpEnd) return <GhoonghatJump t={t} p={prog(t, K.jump, K.jumpEnd)} />;
  if (t < K.end) return <Black />;
  // Loop: the last beat is frame 0 again, so the reel flows straight back into the hook.
  if (t >= END - LOOP) return (
    <g>
      <HookUtaara t={t} p={0} lean={0} glint={0} />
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
// The payal behind him: one short chime per step, cut off when he stops.
const PAYAL = Array.from({ length: 12 }).map((_, i) => s('u1-payal').start - 0.3 + i * 0.58).filter((a) => a < K.stop - 0.2);

const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {tl.segments.map((g) => (
        <Sequence key={g.id} from={Math.round(g.start * fps)} durationInFrames={Math.ceil(g.fileDuration * fps) + 3} layout="none" name={g.id}>
          <Html5Audio src={staticFile(g.file)} />
        </Sequence>
      ))}
      {/* Hook: crickets, a low drone; the flame bends with no wind. */}
      <Cue bed src="sound/ambience/night-crickets-loop.mp3" at={0} until={K.title} vol={0.35} fadeOut={0.4} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={0.5} until={K.title} vol={0.25} loop fadeIn={1.5} fadeOut={0.3} />
      <Cue src={`${F}diya-flame-flutter.wav`} at={K.lean - 0.1} until={K.lean + 1.6} vol={0.45} fadeOut={0.5} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={K.rule} vol={0.4} />
      {/* Title. */}
      <Cue src="soundeffect/risers/reverse-riser.wav" at={K.title - 1.1} vol={0.35} />
      <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={K.title} vol={0.55} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.title} vol={0.5} />
      <Cue src={`${F}temple-bell.wav`} at={K.title + 0.2} until={K.day} vol={0.3} fadeOut={0.6} />
      {/* Bua's call, in the dark: the phone buzzing, then a low drone under her too-eager voice (no bazaar, no music). */}
      <Cue bed src={`${F}phone-ring-soft.wav`} at={K.day + 0.2} until={K.call} vol={0.3} loop fadeOut={0.15} />
      <Cue src={`${F}phone-vibrate.wav`} at={K.day + 0.2} until={K.call} vol={0.3} loop fadeOut={0.15} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.day} until={K.field + 1} vol={0.22} loop fadeIn={0.8} fadeOut={1.2} />
      {/* The highway, the bus pulling away; the fields; crickets everywhere. */}
      <Cue src="sound/ambience/road-traffic.mp3" at={K.highway} until={K.field} vol={0.3} fadeOut={1.5} />
      <Cue bed src="sound/ambience/night-crickets-loop.mp3" at={K.highway + 0.5} until={K.out} vol={0.4} fadeIn={1.2} />
      <Cue src={`${F}dog-howl-distant.mp3`} at={K.field + 0.6} vol={0.22} />
      {/* The bell that rings with no wind. */}
      <Cue src={`${F}temple-bell.wav`} at={K.bell1} until={K.bell1 + 3.5} vol={0.5} fadeOut={1.2} />
      <Cue src={`${F}temple-bell.wav`} at={K.bell2} until={K.bell2 + 3} vol={0.38} fadeOut={1.2} />
      <Cue bed src="sound/drones/suspense-mystery-bass.mp3" at={K.close} until={K.kick} vol={0.25} fadeIn={0.8} fadeOut={0.2} />
      <Cue src="soundeffect/human/slow-heartbeat.mp3" at={K.f2} until={K.ring} vol={0.28} fadeIn={0.5} fadeOut={0.2} />
      {/* Ma calls; his foot; the pot; the diya; then nothing at all. */}
      <Cue src={`${F}phone-ring-soft.wav`} at={K.ring} until={K.kick + 0.25} vol={0.75} />
      <Cue src={`${F}phone-vibrate.wav`} at={K.ring} until={K.kick + 0.25} vol={0.5} />
      <Cue src={`${F}earth-thud.wav`} at={K.kick} vol={0.8} />
      <Cue src="soundeffect/glitch/glass-crack.wav" at={K.kick + 0.03} vol={0.4} />
      <Cue src="soundeffect/foley/wood-dominoes.mp3" at={K.kick + 0.12} until={K.kick + 1.1} vol={0.18} fadeOut={0.4} />
      <Cue src="soundeffect/risers/flame-out-swoosh.mp3" at={K.out - 0.15} vol={0.6} />
      <Cue src="soundeffect/human/tinnitus-ring.wav" at={K.out + 0.4} until={K.path} vol={0.05} fadeIn={0.8} fadeOut={0.5} />
      {/* The path: his steps, and a payal keeping time with them. */}
      <Cue src={`${F}walking-on-stones.mp3`} at={K.path - 0.2} until={K.stop} vol={0.35} fadeOut={0.1} />
      {PAYAL.map((a, i) => <Cue key={`p${i}`} src={`${F}payal.wav`} at={a} until={a + 0.5} vol={0.22 + i * 0.012} fadeOut={0.15} />)}
      <Cue src="soundeffect/human/fast-heartbeat.mp3" at={K.stop + 0.3} until={K.bolt + 0.6} vol={0.35} fadeIn={0.4} fadeOut={0.4} />
      <Cue src={`${F}payal.wav`} at={K.steps} until={K.steps + 0.55} vol={0.45} fadeOut={0.15} />
      <Cue src={`${F}payal.wav`} at={K.steps + 0.55} until={K.steps + 1.1} vol={0.6} fadeOut={0.15} />
      <Cue src={`${F}walking-on-stones.mp3`} at={K.steps + 1.0} until={K.run + 0.2} vol={0.6} />
      {/* Home: the door, the kundi; Dadi's lantern; dogs far off. */}
      <Cue src="soundeffect/impacts/door-bang.wav" at={K.run + 0.15} vol={0.55} />
      <Cue src={`${F}wood-tak.wav`} at={K.bolt} vol={0.7} />
      <Cue bed src={`${F}diya-flame-flutter.wav`} at={K.dadi} until={K.sleep} vol={0.3} fadeOut={0.4} />
      <Cue src={`${F}dogs-howling-chorus.mp3`} at={K.dadi + 0.6} vol={0.14} />
      <Cue bed src="sound/drones/low-drone-loop.wav" at={K.run} until={K.sleep + 1} vol={0.22} loop fadeIn={1} fadeOut={1} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={s('u1-dadi').end + 0.1} vol={0.45} />
      {/* Night: crickets back, far off; her humming. */}
      <Cue bed src="sound/ambience/night-crickets-loop.mp3" at={K.sleep} until={K.wake} vol={0.18} fadeIn={1} fadeOut={0.1} />
      {/* Awake under the peepal: cold wind, the bells, the chunri pulled taut. */}
      <Cue bed src="sound/ambience/scary-wind.mp3" at={K.wake} until={K.jump} vol={0.3} fadeIn={0.2} fadeOut={0.3} />
      <Cue src={`${F}temple-bell.wav`} at={K.wake + 0.25} until={K.wake + 3} vol={0.28} fadeOut={1} />
      <Cue src="soundeffect/human/slow-heartbeat.mp3" at={K.chunri} until={K.jump} vol={0.3} fadeIn={0.8} />
      <Cue src={`${F}thread-pull.wav`} at={K.tug - 0.05} vol={0.7} />
      <Cue src="soundeffect/risers/suspense-swell.mp3" at={K.prints + 1.5} until={K.counter + 0.3} vol={0.3} fadeOut={0.3} />
      <Cue src="soundeffect/human/single-heartbeat.mp3" at={K.counter} vol={0.5} />
      <Cue src={`${F}payal.wav`} at={K.jump - 0.9} until={K.jump - 0.4} vol={0.35} fadeOut={0.15} />
      {/* ⚡ Her. */}
      {/* The hit is cut short so her laugh, circling the head, is what fills the black after it. */}
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.jump} until={K.jump + 1.0} vol={0.95} fadeOut={0.5} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.jump} vol={0.9} />
      <Cue src={`${F}payal.wav`} at={K.jump} vol={0.7} />
      <Cue src="soundeffect/glitch/short-impact-static.mp3" at={K.jumpEnd} vol={0.55} />
      {/* End card; the bell again, as at the crossroads. */}
      <Cue bed src="sound/music/best2.mp3" at={K.end} until={END} vol={0.2} fadeIn={1} fadeOut={1.2} />
      <Cue src={`${F}temple-bell.wav`} at={END - 1.4} until={END} vol={0.3} />
      {/* Loop seam: the hook's crickets come back under the last beat. */}
      <Cue src="sound/ambience/night-crickets-loop.mp3" at={END - LOOP - 0.3} until={END} vol={0.35} fadeIn={0.4} />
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

const Phere: React.FC<{ top: number; opacity: number; size?: number; n?: string }> = ({ top, opacity, size = 64, n = 'फेरा 1/7' }) => (
  <div style={{ position: 'absolute', top, width: 1080, display: 'flex', justifyContent: 'center', opacity }}>
    <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: size, color: '#fff', padding: '8px 40px', borderRadius: 18, border: `4px solid ${RED}`, background: 'rgba(120,10,16,0.55)', textShadow: OUTLINE }}>
      🔴 {n}
    </div>
  </div>
);

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  const hp = interpolate(t, [s('u1-hook').end, s('u1-hook').end + 0.4], [1, 0], clamp);
  if (hp > 0) els.push(<div key="hp" style={{ ...text(36, '#cfd8e6'), top: 220, opacity: hp * 0.85 }}>🎧 हेडफ़ोन लगाकर सुनें</div>);
  // Hook text from frame 0 (and again on the loop seam, red line not yet in, so the seam matches frame 0).
  const seam = prog(t, END - LOOP, END - 0.2);
  const hk = t < K.end ? interpolate(t, [s('u1-hook').end + 0.2, s('u1-hook').end + 0.5], [1, 0], clamp) : seam;
  if (hk > 0) {
    const red = t < K.end ? interpolate(t, [K.kabhi - 0.05, K.kabhi + 0.12], [0, 1], clamp) : 0;
    els.push(
      <div key="hk0" style={{ ...text(54, '#cfd8e6'), top: 400, opacity: hk }}>आपकी दादी-नानी ने भी कहा होगा…</div>,
      <div key="hk1" style={{ ...text(92, '#f4f4f4', FONT.title), top: 490, opacity: hk }}>चौराहे पर पड़ी कोई चीज़…</div>,
      <div key="hk2" style={{ ...text(112, RED, FONT.title), top: 610, opacity: hk * red, textShadow: redGlow, transform: `scale(${1.25 - 0.25 * red})` }}>कभी मत लाँघना।</div>,
    );
    if (t >= K.end) els.push(<div key="hp2" style={{ ...text(36, '#cfd8e6'), top: 220, opacity: hk * 0.85 }}>🎧 हेडफ़ोन लगाकर सुनें</div>);
  }
  const rule = fade(t, K.rule, K.title + 0.05, 0.3);
  if (rule > 0) els.push(
    <div key="rb" style={{ position: 'absolute', top: 440, left: 0, width: 1080, height: 380, opacity: rule, background: 'linear-gradient(180deg, rgba(5,7,12,0) 0%, rgba(5,7,12,0.85) 25%, rgba(5,7,12,0.85) 75%, rgba(5,7,12,0) 100%)' }} />,
    <div key="r1"style={{ ...text(70, '#f4f4f4', FONT.title), top: 520, opacity: rule }}>उतारा: किसी की बला।</div>,
    <div key="r2" style={{ ...text(84, RED, FONT.title), top: 640, opacity: rule, textShadow: redGlow }}>जो लाँघे… बला उसकी।</div>,
  );
  if (t >= K.title && t < K.day) {
    const a = (d: number) => interpolate(t, [K.title + d, K.title + d + 0.35], [0, 1], clamp) * interpolate(t, [K.day - 0.3, K.day], [1, 0], clamp);
    els.push(
      <div key="t2" style={{ ...text(230, '#f4f4f4', FONT.title), top: 400, opacity: a(0), transform: `scale(${1 + (1 - a(0)) * 0.15})` }}>उतारा</div>,
      <div key="t3" style={{ ...text(64, '#ff3b3b'), top: 720, opacity: a(0.3), textShadow: redGlow }}>PART 1</div>,
      <Phere key="t4" top={830} opacity={a(0.55)} size={56} n="फेरा 1/7" />,
    );
  }
  const ph = fade(t, K.counter, K.jump, 0.2);
  if (ph > 0) els.push(<Phere key="ph" top={300} opacity={ph} size={76 + (1 - prog(t, K.counter, K.counter + 0.3)) * 24} />);
  if (t >= K.end) {
    const out = 1 - prog(t, END - LOOP - 0.4, END - LOOP);
    const a = (d: number, len = 0.5) => interpolate(t, [K.end + d, K.end + d + len], [0, 1], clamp) * out;
    els.push(
      <div key="e1" style={{ ...text(80, '#f4f4f4', FONT.title), top: 340, opacity: a(0.1) }}>आपके गाँव में उतारे को<br />क्या कहते हैं?</div>,
      <div key="e3" style={{ ...text(52), top: 600, opacity: a(1.0) }}>कमेंट करो 👇</div>,
      <Phere key="e4" top={740} opacity={a(1.6)} size={58} n="फेरे 1/7" />,
      <div key="nx" style={{ position: 'absolute', top: 880, left: 60, width: 960, opacity: a(1.9) }}>
        <div style={{ ...text(68, RED, FONT.title), position: 'relative', left: 0, textShadow: redGlow }}>PART 2 में…</div>
        <div style={{ ...text(66, '#f4f4f4', FONT.title), position: 'relative', left: 0, marginTop: 4 }}>वो बला किसकी है?</div>
      </div>,
      <div key="e5" style={{ ...text(78), top: 1170, opacity: a(2.4) }}>@hauntedtoons.horror</div>,
      <div key="e5b" style={{ ...text(42, '#cfd8e6'), top: 1262, opacity: a(2.4) }}><span style={{ color: '#ff4a4a' }}>▶</span> YouTube · Instagram</div>,
      <div key="e6" style={{ position: 'absolute', top: 1350, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(2.8) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 50, color: '#fff', padding: '12px 40px', border: `4px solid ${RED}`, background: 'rgba(208,32,42,0.25)', transform: `scale(${1 + Math.sin(t * 5) * 0.03})`, textShadow: OUTLINE }}>
          FOLLOW करो · ताकि PART 2 मिस न हो
        </div>
      </div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<Brand /></AbsoluteFill>;
};

// ---------- Composition ----------

export const S5Part1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const shake = t >= K.jump && t < K.jump + 0.5 ? 30 : t >= K.kick && t < K.kick + 0.35 ? 16 : t >= K.steps + 1 && t < K.bolt + 0.3 ? 7 : t >= K.wake && t < K.jump ? 3.5 : 2.5;
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <Flicker amount={0.04}>
        <Camera progress={0} zoom={[1.03, 1.03]} shake={shake}>
          <AbsoluteFill>
            <svg width={1080} height={1920} viewBox="0 0 1080 1920"><Shot t={t} /></svg>
          </AbsoluteFill>
        </Camera>
      </Flicker>
      <ColorFlash t={t} at={K.title} color={RED} peak={0.4} dur={0.35} />
      <ColorFlash t={t} at={K.out} color="#000000" peak={0.7} dur={0.3} />
      <ColorFlash t={t} at={K.jump} color={RED} peak={0.6} dur={0.45} />
      <Vignette strength={0.85} />
      <Grain opacity={0.08} />
      <Overlays t={t} />
      {!(t >= K.title && t < K.day) && t < K.end ? <Captions t={t} tl={tl} hidden={['u1-hook']} top={1250} /> : null}
      <SoundDesign />
    </AbsoluteFill>
  );
};
