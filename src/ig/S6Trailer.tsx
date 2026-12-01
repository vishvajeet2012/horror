// Trailer (~56s) for Story 6 "चौथा कंधा", before Part 1 is out. Nothing that gives the twist away (no Papa, no
// Maa, no Chutki). Cold open in the dark: bamboo creaking, a far chant "राम नाम सत्य है" with no footsteps. The
// hook to the viewer over a cot whose feet point at the door ("आपके पैर किस तरफ़ हैं?"); the lane by day, the
// kafan shops; Amma's rule from her window; night falls: the bier comes up the lane on three shoulders, the
// fourth pole dragging; the register, "मनु मिश्रा" struck out in red; the three heads lift toward us and the
// film song's chorus comes back exactly on the hit (kept very low, a bed only); ⚡ three flashes; black;
// "कंधा…" at your ear; a bamboo pole slides through the door gap onto his shoulder. Title, end card.
// song = false renders it without the film song (add one from Instagram's library instead).
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/IGS6.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Flicker, Glitch, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { Black } from '../lib/ut-p1';
import { AmmaWindow, BedFeet, FlashHoods, GaliDay, GaliNight, PoleDoor, Register, TitleBg } from '../lib/ck-t';

export const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg, w = tl.word;
const END = tl.duration;
const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const ease = (p: number) => p * p * (3 - 2 * p);
const talkOf = (t: number, ...ids: string[]) => (ids.some((id) => t >= s(id).start && t < s(id).end) ? 1 : 0);

export const K = {
  open: s('t6-hook1').start - 0.5,
  murde: w('t6-hook2', 'ऐसे'),
  gali: s('t6-hook2').end + 0.45,
  amma: s('t6-amma1').start - 0.6,
  night: s('t6-amma2').end + 0.25,
  reg: s('t6-babu').start - 1.3,
  strike: w('t6-babu', 'कटा'),
  turn: s('t6-dekha').start - 0.4,
  kick: s('t6-dekha').end + 0.35,
  poleIn: s('t6-kandha').start,
  pole: s('t6-kandha').end + 0.15,
  title: s('t6-kandha').end + 1.45,
  end: s('t6-kandha').end + 4.0,
};
export const FLASHES = [K.kick, K.kick + 0.55, K.kick + 1.1];
const BLACK = K.kick + 1.65;

// ---------- Picture ----------

export const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t < K.open) return <Black />;
  if (t < K.gali) {
    const pass = prog(t, s('t6-hook2').start + 0.6, s('t6-hook2').start + 3.6);
    return (
      <g>
        <BedFeet t={t} p={prog(t, K.open, K.gali)} pass={pass > 0 && pass < 1 ? pass : 0} />
        <rect width={1080} height={1920} fill="#000" opacity={1 - prog(t, K.open, K.open + 0.8)} />
      </g>
    );
  }
  if (t < K.amma) return <GaliDay t={t} p={prog(t, K.gali, K.amma)} />;
  if (t < K.night) return <AmmaWindow t={t} p={ease(prog(t, K.amma, K.night))} talk={talkOf(t, 't6-amma1', 't6-amma2')} look={0.2} />;
  // Night falls: a breath of black, then the lane in the dark and the bier coming up it.
  if (t < K.reg) {
    const d = 0.92 - ease(prog(t, K.night + 0.4, K.reg)) * 0.52;
    return (
      <g>
        <GaliNight t={t} d={d} lift={0} />
        <rect width={1080} height={1920} fill="#000" opacity={1 - prog(t, K.night, K.night + 0.7)} />
      </g>
    );
  }
  if (t < K.turn) return <Register t={t} p={prog(t, K.reg, K.turn)} strike={ease(prog(t, K.strike, K.strike + 0.7))} />;
  // Stopped right below the window. The three heads lift, slowly, toward us.
  if (t < K.kick) return <GaliNight t={t} d={0.36} lift={ease(prog(t, K.turn + 0.8, K.kick - 0.25))} z={1 + prog(t, K.turn, K.kick) * 0.18} />;
  for (let k = 2; k >= 0; k--) if (t >= FLASHES[k] && t < BLACK) return <FlashHoods t={t} k={k} />;
  if (t < K.poleIn) return <Black />;
  if (t < K.title) return <PoleDoor t={t} p={ease(prog(t, K.poleIn, K.pole))} />;
  return <TitleBg t={t} />;
};

// ---------- Sound ----------

const Cue: React.FC<{ src: string; at: number; until?: number; vol?: number; fadeIn?: number; fadeOut?: number; loop?: boolean }> = ({
  src, at, until, vol = 1, fadeIn = 0, fadeOut = 0, loop,
}) => {
  const { fps } = useVideoConfig();
  const dur = until !== undefined ? Math.max(1, Math.round((until - at) * fps)) : undefined;
  const volume = (f: number) => {
    const local = f / fps, tAbs = at + local;
    let v = vol;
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

// The film song: a bed only, kept LOW the whole way (user's ask). It comes in on the lane by day, stays under
// Amma, sinks into its own quiet break under the night lane and the register, and its chorus comes back at
// 2:22.6 exactly on the ⚡ — still well under the hits. Ducked further under every voice.
const SONG = 'sound/music/muskaanein-jhooti-hai.mp3', SONG_HIT = 142.6;
const songVol = (t: number) => {
  const shape = interpolate(
    t,
    [K.gali, K.gali + 1.2, K.amma, K.night - 0.3, K.night + 0.6, K.kick - 0.05, K.kick, K.title, K.end, END - 1.4, END],
    [0, 0.07, 0.06, 0.05, 0.07, 0.07, 0.2, 0.16, 0.15, 0.13, 0],
    clamp,
  );
  const voice = tl.segments.some((g) => !g.id.includes('chant') && t >= g.start - 0.15 && t < g.end + 0.3) ? 0.6 : 1;
  return shape * voice;
};
// The chant is far off and under the narrator.
const segVol = (id: string) => (id.startsWith('t6-chant-a') || id.startsWith('t6-chant-b') ? 0.55 : id.includes('chant') ? 0.7 : 1);

const F = 'soundeffect/foley/';
export const SoundDesign: React.FC<{ song: boolean }> = ({ song }) => {
  const { fps } = useVideoConfig();
  const creaks = (from: number, n: number, gap: number, vol: number) =>
    Array.from({ length: n }).map((_, i) => <Cue key={`cr${from}${i}`} src={`${F}creaky-wood.mp3`} at={from + i * gap} until={from + i * gap + 1.4} vol={vol} fadeOut={0.3} />);
  return (
    <>
      {tl.segments.map((g) => (
        <Sequence key={g.id} from={Math.round(g.start * fps)} durationInFrames={Math.ceil(g.fileDuration * fps) + 3} layout="none" name={g.id}>
          <Html5Audio src={staticFile(g.file)} volume={segVol(g.id)} />
        </Sequence>
      ))}
      {song && (
        <Sequence from={Math.round(K.gali * fps)} layout="none" name="song">
          <Html5Audio src={staticFile(SONG)} trimBefore={Math.round((SONG_HIT - (K.kick - K.gali)) * fps)} volume={(f) => songVol(K.gali + f / fps)} />
        </Sequence>
      )}
      {/* Cold open: a dog far off… then it stops. The bier's bamboo creaking in the dark. */}
      <Cue src={`${F}dog-howl-distant.mp3`} at={0} until={1.1} vol={0.12} fadeOut={0.05} />
      <Cue src="sound/drones/low-drone-loop.wav" at={0} until={K.gali} vol={0.22} loop fadeIn={0.6} fadeOut={0.4} />
      {creaks(0.5, 3, 1.3, 0.32)}
      {/* The cot, the door: room tone; on "मुर्दों" a cold sting; a shadow passes under the door with no footsteps. */}
      <Cue src="sound/ambience/dark-room-tone.mp3" at={K.open} until={K.gali} vol={0.28} fadeIn={0.6} fadeOut={0.3} />
      <Cue src={`${F}soil-shift.wav`} at={s('t6-hook2').start + 0.6} until={s('t6-hook2').start + 3.1} vol={0.16} fadeIn={0.4} fadeOut={0.6} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={K.murde} vol={0.35} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.murde} vol={0.4} />
      {/* The lane by day: the bazaar, a temple bell, a crow. */}
      <Cue src="sound/ambience/bazaar-crowd.mp3" at={K.gali} until={K.amma + 1.5} vol={0.18} fadeIn={0.5} fadeOut={1.2} />
      <Cue src={`${F}temple-bell.wav`} at={K.gali + 0.6} until={K.gali + 4} vol={0.1} fadeOut={1} />
      <Cue src={`${F}crow-caw.mp3`} at={K.gali + 2.6} vol={0.25} />
      {/* Amma: chalk on the window frame. */}
      <Cue src="sound/ambience/scary-wind.mp3" at={K.amma} until={K.night} vol={0.08} fadeIn={0.6} fadeOut={0.3} />
      <Cue src={`${F}pen-write.wav`} at={K.amma + 0.3} until={K.amma + 1.5} vol={0.22} fadeOut={0.2} />
      {/* Night: wind hum, the bamboo creaking in time, the dragging pole. */}
      <Cue src="soundeffect/risers/horror-swish.mp3" at={K.night} vol={0.3} />
      <Cue src="sound/drones/deep-cinematic-wind-hum.mp3" at={K.night} until={K.kick} vol={0.26} fadeIn={0.8} fadeOut={0.1} />
      {creaks(K.night + 0.4, 4, 1.4, 0.3)}
      <Cue src={`${F}soil-shift.wav`} at={K.night + 0.6} until={K.reg} vol={0.18} loop fadeIn={0.5} fadeOut={0.4} />
      {/* The register: lantern, a page, the pen drawing the red line, a heartbeat. */}
      <Cue src={`${F}diya-flame-flutter.wav`} at={K.reg} until={K.turn} vol={0.22} fadeIn={0.3} fadeOut={0.3} />
      <Cue src={`${F}page-turn.wav`} at={K.reg + 0.2} vol={0.4} />
      <Cue src={`${F}pen-write.wav`} at={K.strike} until={K.strike + 0.75} vol={0.4} fadeOut={0.15} />
      <Cue src="soundeffect/human/single-heartbeat.mp3" at={K.strike + 0.9} vol={0.5} />
      {/* The heads lift: everything thins out to a ring and a slow heartbeat. */}
      <Cue src="soundeffect/human/slow-heartbeat.mp3" at={K.turn} until={K.kick} vol={0.4} fadeIn={0.5} />
      <Cue src="soundeffect/human/tinnitus-ring.wav" at={K.turn + 0.6} until={K.kick} vol={0.05} fadeIn={1} />
      {/* ⚡ The hits. */}
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.kick} until={K.kick + 1} vol={0.95} fadeOut={0.5} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.kick} vol={0.9} />
      <Cue src="soundeffect/impacts/big-cinematic-impact.mp3" at={FLASHES[1]} vol={0.5} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={FLASHES[2]} until={FLASHES[2] + 1} vol={0.7} fadeOut={0.5} />
      <Cue src="soundeffect/glitch/short-impact-static.mp3" at={BLACK} vol={0.5} />
      {/* "कंधा…" — the pole slides through the door gap, and lands. */}
      <Cue src={`${F}soil-shift.wav`} at={K.poleIn} until={K.pole} vol={0.32} fadeIn={0.2} />
      <Cue src={`${F}wood-hit.mp3`} at={K.pole} vol={0.75} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.pole} vol={0.6} />
      {/* Title. */}
      <Cue src="soundeffect/impacts/cinematic-whoosh-deep-impact.mp3" at={K.title} vol={0.45} />
      <Cue src={`${F}temple-bell.wav`} at={END - 2.2} until={END} vol={0.12} fadeOut={1} />
    </>
  );
};

// ---------- Text ----------

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';
const RED = '#c0141c';
const redGlow = `0 0 24px rgba(255,40,40,0.6), ${OUTLINE}`;
const text = (size: number, color = '#f4f4f4', font = FONT.caption): React.CSSProperties => ({
  position: 'absolute', left: 60, width: 960, textAlign: 'center', fontFamily: font, fontWeight: font === FONT.caption ? 800 : 400,
  fontSize: size, lineHeight: 1.25, color, textShadow: OUTLINE,
});
const fade = (t: number, a: number, b: number, f = 0.25) => interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);

const Brand: React.FC = () => (
  <div style={{ position: 'absolute', top: 132, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, color: '#ffffff', opacity: 0.55, textShadow: OUTLINE, letterSpacing: 1, lineHeight: 1.15 }}>
    <div style={{ fontSize: 34 }}><span style={{ color: '#ff4a4a' }}>◉</span> @hauntedtoons.horror</div>
    <div style={{ fontSize: 24 }}><span style={{ color: '#ff4a4a' }}>▶</span> YouTube · Instagram</div>
  </div>
);

const Pill: React.FC<{ label: string; opacity: number; top?: number; red?: boolean }> = ({ label, opacity, top = 260, red }) => (
  <div style={{ position: 'absolute', top, width: 1080, display: 'flex', justifyContent: 'center', opacity }}>
    <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 46, color: '#fff', padding: '6px 30px', borderRadius: 14, background: red ? 'rgba(120,10,16,0.6)' : 'rgba(5,7,12,0.6)', textShadow: OUTLINE, letterSpacing: 1 }}>{label}</div>
  </div>
);

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  // The hook line, in red.
  const hook = fade(t, K.murde, K.gali, 0.2);
  if (hook > 0) els.push(
    <div key="h1" style={{ ...text(78, '#f4f4f4', FONT.title), top: 470, opacity: hook }}>दरवाज़े की तरफ़ पैर…</div>,
    <div key="h2" style={{ ...text(112, RED, FONT.title), top: 580, opacity: hook, textShadow: redGlow, transform: `scale(${1.12 - prog(t, K.murde, K.murde + 0.25) * 0.12})` }}>सिर्फ़ मुर्दों के।</div>,
  );
  const gali = fade(t, K.gali + 0.3, K.amma, 0.3);
  if (gali > 0) els.push(<Pill key="g" label="बनारस · मणिकर्णिका का रास्ता" opacity={gali} />);
  const night = fade(t, K.night + 0.7, K.reg, 0.3);
  if (night > 0) els.push(<Pill key="n" label="🔴 रात 1/5" opacity={night} red />);
  if (t >= K.title) {
    const a = (d: number, len = 0.4) => interpolate(t, [K.title + d, K.title + d + len], [0, 1], clamp);
    const b = (d: number, len = 0.4) => interpolate(t, [K.end + d, K.end + d + len], [0, 1], clamp);
    els.push(
      <div key="t0" style={{ ...text(44, '#cfd8e6'), top: 470, opacity: a(0), letterSpacing: 2 }}>HauntedToons प्रस्तुत करता है</div>,
      <div key="t1" style={{ ...text(170, '#f4f4f4', FONT.title), top: 540, opacity: a(0.25), textShadow: redGlow, transform: `scale(${1 + (1 - a(0.25)) * 0.15})` }}>चौथा कंधा</div>,
      <div key="t2" style={{ ...text(52, '#ff3b3b'), top: 790, opacity: a(0.9), textShadow: redGlow, letterSpacing: 2 }}>5 रातें · 5 भाग</div>,
      <div key="e1" style={{ ...text(60, '#f4f4f4', FONT.title), top: 930, opacity: b(0) }}>जल्द आ रहा है…</div>,
      <div key="e2" style={{ position: 'absolute', top: 1050, width: 1080, display: 'flex', justifyContent: 'center', opacity: b(0.4) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 62, color: '#fff', padding: '12px 44px', borderRadius: 18, border: `4px solid ${RED}`, background: 'rgba(120,10,16,0.55)', textShadow: OUTLINE, transform: `scale(${1 + Math.sin(t * 5) * 0.03})` }}>
          कमेंट करो: RELEASE 🔔
        </div>
      </div>,
      <div key="e3" style={{ ...text(66), top: 1240, opacity: b(0.9) }}>@hauntedtoons.horror</div>,
      <div key="e4" style={{ ...text(40, '#cfd8e6'), top: 1330, opacity: b(0.9) }}><span style={{ color: '#ff4a4a' }}>▶</span> YouTube · Instagram</div>,
      <div key="e5" style={{ position: 'absolute', top: 1420, width: 1080, display: 'flex', justifyContent: 'center', opacity: b(1.3) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 48, color: '#fff', padding: '10px 40px', border: `4px solid ${RED}`, background: 'rgba(208,32,42,0.25)', textShadow: OUTLINE }}>SUBSCRIBE · FOLLOW करो</div>
      </div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<Brand /></AbsoluteFill>;
};

// ---------- Composition ----------

export const S6Trailer: React.FC<{ song: boolean }> = ({ song }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const jolt = FLASHES.some((f) => t >= f && t < f + 0.3) || (t >= K.pole && t < K.pole + 0.3);
  const shake = jolt ? 26 : t >= K.turn && t < K.kick ? 3.5 : 2.5;
  const glitch = interpolate(t, [BLACK, BLACK + 0.06, BLACK + 0.3], [0, 0.6, 0], clamp);
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <Flicker amount={0.04}>
        <Camera progress={0} zoom={[1.03, 1.03]} shake={shake}>
          <Glitch intensity={glitch}>
            <AbsoluteFill>
              <svg width={1080} height={1920} viewBox="0 0 1080 1920"><Shot t={t} /></svg>
            </AbsoluteFill>
          </Glitch>
        </Camera>
      </Flicker>
      <ColorFlash t={t} at={K.murde} color="#ff2020" peak={0.25} dur={0.3} />
      {FLASHES.map((f) => <ColorFlash key={f} t={t} at={f} color="#eef3ff" peak={0.35} dur={0.15} />)}
      <Vignette strength={0.85} />
      <Grain opacity={0.08} />
      <Overlays t={t} />
      {t >= K.open && t < K.title ? <Captions t={t} tl={tl} hidden={[]} top={1290} /> : null}
      <SoundDesign song={song} />
    </AbsoluteFill>
  );
};
