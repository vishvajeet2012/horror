// Instagram Story promo (~15s): asks the viewers of "जवाब मत देना" to watch Story 4 "सुरंग 33" on the page.
// Story 4's own Part 1 shots and takes: the dark carriage with tunnel lamps sweeping past ("अपवर्ग… मेरा हाथ
// पकड़…"), the mouth of Tunnel 33 ("…ढाई मिनट तक घुप्प अँधेरा"), the copy's too-wide smile ("…दिशु बदल गई।"),
// ⚡ her face above you, then the card: सुरंग 33 · 5 भाग · पूरी कहानी पेज पर · Follow @hauntedtoons.horror.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/IGS4.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { Black, ColdDark, EndBg, FaceAbove, RED, SeatLeft, TitleBg } from '../lib/sr-p1';

const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg, w = tl.word;
const END = tl.duration;
const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));

const K = {
  lamps: [0.3, 1.3, 2.3],
  tunnel: s('igs4-hook').start - 0.1,
  dark: w('igs4-hook', 'तक घुप्प'),
  copy: s('igs4-badal').start - 0.15,
  jump: s('igs4-badal').end + 0.15,
  card: s('igs4-badal').end + 0.75,
};

const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t < K.tunnel) return <ColdDark t={t} lamps={K.lamps} />;
  if (t < K.dark) return <TitleBg t={t} p={prog(t, K.tunnel, K.dark)} />;
  if (t < K.copy) return <Black />;
  if (t < K.jump) return <SeatLeft t={t} flash={0} tilt={-6 * prog(t, K.copy, K.jump)} talk={0} />;
  if (t < K.card) return <FaceAbove t={t} p={prog(t, K.jump, K.card)} />;
  return <EndBg t={t} />;
};

const Cue: React.FC<{ src: string; at: number; until?: number; vol?: number; loop?: boolean }> = ({ src, at, until, vol = 1, loop }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.round(at * fps)} durationInFrames={until !== undefined ? Math.max(1, Math.round((until - at) * fps)) : undefined} layout="none" name={src.split('/').pop()}>
      <Html5Audio src={staticFile(src)} volume={vol} loop={loop} />
    </Sequence>
  );
};

const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {tl.segments.map((g) => (
        <Sequence key={g.id} from={Math.round(g.start * fps)} durationInFrames={Math.ceil(g.fileDuration * fps) + 3} layout="none" name={g.id}>
          <Html5Audio src={staticFile(g.file)} />
        </Sequence>
      ))}
      <Cue src="soundeffect/foley/toy-train-tunnel.wav" at={0} until={K.dark} vol={0.4} loop />
      {K.lamps.map((at, i) => <Cue key={i} src="soundeffect/risers/horror-swish.mp3" at={at} vol={0.12} />)}
      <Cue src="soundeffect/foley/train-horn-hills.wav" at={K.tunnel + 0.2} vol={0.3} />
      <Cue src="sound/drones/low-drone-loop.wav" at={0} until={K.jump} vol={0.25} loop />
      <Cue src="soundeffect/glitch/power-cut.wav" at={K.dark} vol={0.7} />
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={w('igs4-badal', 'दिशु बदल')} vol={0.4} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.jump} until={K.card + 0.4} vol={1} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.jump} vol={0.9} />
      <Cue src="soundeffect/human/creature-scream.mp3" at={K.jump} until={K.card} vol={0.45} />
      <Cue src="sound/music/best2.mp3" at={K.card} until={END} vol={0.2} />
    </>
  );
};

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';
const redGlow = `0 0 24px rgba(255,40,40,0.6), ${OUTLINE}`;
const text = (size: number, color = '#f4f4f4', font = FONT.caption): React.CSSProperties => ({
  position: 'absolute', left: 60, width: 960, textAlign: 'center', fontFamily: font, fontWeight: font === FONT.caption ? 800 : 400,
  fontSize: size, lineHeight: 1.25, color, textShadow: OUTLINE,
});
const fade = (t: number, a: number, b: number, f = 0.25) => interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  const badge = fade(t, 0.05, K.jump, 0.25);
  if (badge > 0) els.push(
    <div key="badge" style={{ position: 'absolute', top: 290, width: 1080, display: 'flex', justifyContent: 'center', opacity: badge }}>
      <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 42, color: '#fff', padding: '10px 32px', borderRadius: 40, background: 'rgba(179,18,27,0.6)', textShadow: OUTLINE }}>
        🕯️ जवाब मत देना पसंद आई? तो ये भी देखो 👇
      </div>
    </div>,
  );
  const title = fade(t, K.tunnel + 0.2, K.dark, 0.3);
  if (title > 0) els.push(
    <div key="t1" style={{ ...text(190, '#f4f4f4', FONT.title), top: 420, opacity: title }}>सुरंग 33</div>,
    <div key="t2" style={{ ...text(54, '#ff3b3b'), top: 660, opacity: title, textShadow: redGlow }}>HauntedToons की नई कहानी</div>,
  );
  if (t >= K.card) {
    const a = (d: number, len = 0.35) => interpolate(t, [K.card + d, K.card + d + len], [0, 1], clamp);
    els.push(
      <div key="c1" style={{ ...text(160, '#f4f4f4', FONT.title), top: 360, opacity: a(0) }}>सुरंग 33</div>,
      <div key="c2" style={{ ...text(66, '#ff3b3b', FONT.title), top: 580, opacity: a(0.25), textShadow: redGlow }}>नई कहानी · 5 भाग</div>,
      <div key="c3" style={{ ...text(54), top: 700, opacity: a(0.5) }}>पूरी कहानी पेज पर देखो 👆</div>,
      <div key="c4" style={{ ...text(74), top: 930, opacity: a(0.9) }}>@hauntedtoons.horror</div>,
      <div key="c5" style={{ position: 'absolute', top: 1060, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(1.2) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 58, color: '#fff', padding: '12px 48px', border: `4px solid ${RED}`, background: 'rgba(208,32,42,0.3)', transform: `scale(${1 + Math.sin(t * 5) * 0.04})`, textShadow: OUTLINE }}>
          FOLLOW करो
        </div>
      </div>,
      <div key="c6" style={{ ...text(44, '#cfd8e6'), top: 1220, opacity: a(1.6) }}>🔔 ताकि कोई भाग मिस न हो</div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}</AbsoluteFill>;
};

export const S4StoryPromo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const shake = t >= K.jump && t < K.jump + 0.5 ? 30 : 3;
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <Camera progress={0} zoom={[1.03, 1.03]} shake={shake}>
        <AbsoluteFill>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920"><Shot t={t} /></svg>
        </AbsoluteFill>
      </Camera>
      <ColorFlash t={t} at={K.dark} color="#000000" peak={0.6} dur={0.3} />
      <ColorFlash t={t} at={K.jump} color={RED} peak={0.65} dur={0.5} />
      <Vignette strength={0.85} />
      <Grain opacity={0.08} />
      <Overlays t={t} />
      {t < K.jump && !(t >= K.tunnel + 0.2 && t < K.dark) ? <Captions t={t} tl={tl} hidden={[]} top={1180} /> : null}
      {t >= K.tunnel + 0.2 && t < K.dark ? <Captions t={t} tl={tl} hidden={[]} top={1250} /> : null}
      {t < K.card ? <div style={{ position: 'absolute', top: 1500, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 32, color: '#fff', opacity: 0.55, textShadow: OUTLINE }}>@hauntedtoons.horror</div> : null}
      <SoundDesign />
    </AbsoluteFill>
  );
};
