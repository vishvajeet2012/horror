// Instagram Story (~11.5 s) for "चौथा कंधा" भाग 2, once the part is up: not a trailer, an announcement told the
// horror way. Frame 0: three pairs of bare feet in the light under the door, the far chant. Chutki at your ear:
// "भैया… वो तुम्हें बुला रहे हैं।" (P2's take, s6p2-bulana) while the pole slides through the gap onto his
// shoulder; it bears down ⚡; black; then the card: भाग 2 आ गया है · प्रोफ़ाइल पर जाओ… वो वहीं इंतज़ार कर रहे हैं.
// Every voice and scene is reused from Part 2 (no new TTS). Text stays inside the Story safe area (≈ 280–1500).
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Camera, clamp, ColorFlash, Flicker, Glitch, Grain, Vignette } from '../lib/effects';
import { FONT } from '../lib/fonts';
import { Black } from '../lib/ut-p1';
import { TitleBg } from '../lib/ck-t';
import { UnderDoor } from '../lib/ck-p1';
import { DoorBack } from '../lib/ck-p2v2';

const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const ease = (p: number) => p * p * (3 - 2 * p);

// Timing (s). s6p2-bulana.wav is 3.46 s ("भैया…" ≈ first 1 s).
const BUL = 2.2; // Chutki's whisper
const BULA = BUL + 1.05; // "वो तुम्हें बुला रहे हैं…"
const LAND = BUL + 3.0; // the pole settles on his shoulder
const JUMP = 5.95; // ⚡ it bears down
const BLACK = JUMP + 0.3;
const CARD = JUMP + 0.75;
export const S6P2_STORY_SECONDS = 11.5;
const END = S6P2_STORY_SECONDS;

// ---------- Picture ----------

const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t < BUL - 0.25) return <UnderDoor t={t} inP={1} feet={1} z={1.2 + ease(prog(t, 0, BUL)) * 0.15} />;
  if (t < JUMP) return <DoorBack t={t} pant={0.6} scrape={prog(t, BUL + 0.3, BUL + 2.4)} pole={prog(t, BUL + 0.4, LAND)} z={1.12 + prog(t, BUL, JUMP) * 0.14} />;
  if (t < BLACK) return <DoorBack t={t} pant={0.3} pole={1} press={prog(t, JUMP - 0.02, JUMP + 0.12)} z={1.26} />;
  if (t < CARD) return <Black />;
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

const F = 'soundeffect/foley/', H = 'soundeffect/human/', I = 'soundeffect/impacts/';
const CHANT = 'story6/voiceover/ig-story/fx/t6-chant-a.wav';
const SoundDesign: React.FC = () => (
  <>
    {/* The room in the dark; the chant far off, outside the door. */}
    <Cue src="sound/ambience/dark-room-tone.mp3" at={0} until={JUMP} vol={0.25} fadeIn={0.3} />
    <Cue src="sound/drones/low-drone-loop.wav" at={0} until={JUMP} vol={0.22} loop fadeIn={0.4} />
    <Cue src={CHANT} at={0.15} until={JUMP} vol={0.6} fadeIn={0.3} fadeOut={0.4} />
    <Cue src={`${F}creaky-wood.mp3`} at={0.7} until={2.1} vol={0.3} fadeOut={0.3} />
    {/* Chutki at your ear. The pole scrapes in through the gap and lands. */}
    <Cue src="story6/voiceover/part2/fx/s6p2-bulana.wav" at={BUL} vol={1} />
    <Cue src={`${H}slow-heartbeat.mp3`} at={BUL} until={JUMP} vol={0.35} fadeIn={0.4} />
    <Cue src={`${F}soil-shift.wav`} at={BUL + 0.3} until={LAND} vol={0.3} fadeIn={0.2} />
    <Cue src={`${F}wood-hit.mp3`} at={LAND} vol={0.7} />
    <Cue src={`${I}sub-boom.wav`} at={LAND} vol={0.45} />
    <Cue src="soundeffect/risers/reverse-riser.wav" at={JUMP - 1.4} vol={0.3} />
    {/* ⚡ */}
    <Cue src={`${I}hard-horror-hit.mp3`} at={JUMP} until={JUMP + 1.2} vol={1} fadeOut={0.5} />
    <Cue src={`${I}sub-boom.wav`} at={JUMP} vol={0.9} />
    <Cue src={`${H}creature-scream.mp3`} at={JUMP} until={JUMP + 0.6} vol={0.45} fadeOut={0.15} />
    <Cue src="soundeffect/glitch/short-impact-static.mp3" at={BLACK} vol={0.4} />
    <Cue src={`${H}tinnitus-ring.wav`} at={BLACK} until={CARD + 1.0} vol={0.06} fadeOut={0.6} />
    {/* The card: a deep whoosh, a heartbeat, and the chant far off again. */}
    <Cue src={`${I}cinematic-whoosh-deep-impact.mp3`} at={CARD} vol={0.45} />
    <Cue src={`${H}slow-heartbeat.mp3`} at={CARD + 0.4} until={END} vol={0.25} fadeOut={0.8} />
    <Cue src={CHANT} at={CARD + 0.6} until={END} vol={0.22} fadeIn={0.6} fadeOut={1.2} />
  </>
);

// ---------- Text ----------

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';
const RED = '#c0141c';
const redGlow = `0 0 24px rgba(255,40,40,0.6), ${OUTLINE}`;
const text = (size: number, color = '#f4f4f4', font = FONT.caption): React.CSSProperties => ({
  position: 'absolute', left: 60, width: 960, textAlign: 'center', fontFamily: font, fontWeight: font === FONT.caption ? 800 : 400,
  fontSize: size, lineHeight: 1.25, color, textShadow: OUTLINE,
});
const fade = (t: number, a: number, b: number, f = 0.25) => interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  // Before the hit: the part tag from frame 0, the feet line, then Chutki's words in red.
  // Visible on frame 0 (no fade-in): the hook has to be there on the very first frame.
  const out = (b: number, f: number) => interpolate(t, [b - f, b], [1, 0], clamp);
  const pre = out(JUMP, 0.15);
  if (pre > 0) els.push(
    <div key="pill" style={{ position: 'absolute', top: 300, width: 1080, display: 'flex', justifyContent: 'center', opacity: pre }}>
      <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 44, color: '#fff', padding: '8px 30px', borderRadius: 14, background: 'rgba(120,10,16,0.6)', textShadow: OUTLINE, letterSpacing: 1 }}>
        🔴 चौथा कंधा · भाग 2
      </div>
    </div>,
  );
  const feet = out(BULA, 0.2);
  if (feet > 0) els.push(<div key="feet" style={{ ...text(88, '#f4f4f4', FONT.title), top: 520, opacity: feet }}>दरवाज़े के नीचे…<br />तीन जोड़ी पैर।</div>);
  const bula = fade(t, BULA, JUMP, 0.15);
  if (bula > 0) els.push(
    <div key="bula" style={{ ...text(104, RED, FONT.title), top: 520, opacity: bula, textShadow: redGlow, transform: `scale(${1.1 - prog(t, BULA, BULA + 0.3) * 0.1})` }}>
      वो तुम्हें<br />बुला रहे हैं…
    </div>,
  );
  if (t < CARD) els.push(
    <div key="wm" style={{ position: 'absolute', top: 1480, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 30, color: '#fff', opacity: 0.4, textShadow: OUTLINE }}>@hauntedtoons.horror</div>,
  );
  if (t >= CARD) {
    const a = (d: number, len = 0.4) => interpolate(t, [CARD + d, CARD + d + len], [0, 1], clamp);
    els.push(
      <div key="c1" style={{ ...text(160, '#f4f4f4', FONT.title), top: 360, opacity: a(0), textShadow: redGlow, transform: `scale(${1 + (1 - a(0)) * 0.15})` }}>चौथा कंधा</div>,
      <div key="c2" style={{ ...text(82, '#ff3b3b', FONT.title), top: 600, opacity: a(0.35), textShadow: redGlow }}>भाग 2 आ गया है</div>,
      <div key="c3" style={{ position: 'absolute', top: 790, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(0.9) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 60, color: '#fff', padding: '14px 44px', borderRadius: 18, border: `4px solid ${RED}`, background: 'rgba(120,10,16,0.55)', textShadow: OUTLINE, transform: `scale(${1 + Math.sin(t * 5) * 0.035})` }}>
          प्रोफ़ाइल पर जाओ 👆
        </div>
      </div>,
      <div key="c4" style={{ ...text(54), top: 960, opacity: a(1.5) }}>वो वहीं… तुम्हारा इंतज़ार कर रहे हैं।</div>,
      <div key="c5" style={{ ...text(42, '#cfd8e6'), top: 1130, opacity: a(2.1) }}>🎧 हेडफ़ोन लगाकर · अकेले मत देखना</div>,
      <div key="c6" style={{ ...text(60), top: 1290, opacity: a(2.5) }}>@hauntedtoons.horror</div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}</AbsoluteFill>;
};

// ---------- Composition ----------

export const S6P2Story: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const jolt = (t >= JUMP && t < JUMP + 0.3) || (t >= LAND && t < LAND + 0.2);
  const shake = jolt ? 26 : t >= BUL && t < JUMP ? 3.5 : 2.5;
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
      <ColorFlash t={t} at={JUMP} color="#ff2020" peak={0.4} dur={0.3} />
      <Vignette strength={0.85} />
      <Grain opacity={0.08} />
      <Overlays t={t} />
      <SoundDesign />
    </AbsoluteFill>
  );
};
