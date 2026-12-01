// Instagram Story teaser for "जवाब मत देना" भाग 2 (~15s), after Part 1 crossed 1 lakh views. Story 1's own
// door, Nani's photo and Kamla's face: Maa calls "आरू…"; Aaru thanks a lakh listeners — "अब वो… आप सबका नाम
// जानती है।" — and the light under the door dies; Nani's photo opens its eyes, "आधा ही नियम…"; ⚡; then
// भाग 2 · आधा नियम · जल्द, and Follow @hauntedtoons.horror. Text stays inside the Story safe area.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/IGS1.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Flicker, Glitch, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { Courtyard, Door, RED, Smoke } from '../lib/props';
import { GhostFace } from '../lib/props5';
import { Frame, prog, smooth } from '../lib/shot-utils';

const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg, w = tl.word;
const END = tl.duration;

const K = {
  lightOut: w('igs1-naam', 'नाम'),
  photo: s('igs1-nani').start - 0.5,
  jump: s('igs1-nani').end + 0.15,
  card: s('igs1-nani').end + 0.75,
};

const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t < K.photo) {
    const under = 0.9 * (1 - smooth(prog(t, K.lightOut, K.lightOut + 0.5)));
    return (
      <Camera progress={prog(t, 0, K.photo)} zoom={[1.0, 1.18]} origin="50% 72%" shake={5}>
        <Frame><Door t={t} under={under} crack={under * 0.5} moon={0.15} dark={0.5 * (1 - under)} /></Frame>
      </Camera>
    );
  }
  if (t < K.jump) {
    const line = s('igs1-nani');
    const eyes = smooth(prog(t, line.start - 0.3, line.start));
    const red = prog(t, line.start, line.end);
    const g = t > line.start - 0.35 && t < line.start - 0.15 ? 1 : 0;
    return (
      <Glitch intensity={g}>
        <Camera progress={prog(t, K.photo, K.jump)} zoom={[1.9, 2.7]} origin="50% 57.5%" shake={6}>
          <Frame><Courtyard t={t} diyaLit={0} smoke={0.5} eyes={eyes} red={red} smile={red} /></Frame>
        </Camera>
      </Glitch>
    );
  }
  if (t < K.card) {
    return (
      <Glitch intensity={t < K.jump + 0.08 ? 1 : 0}>
        <Camera progress={0} zoom={[1.0, 1.0]} shake={34}>
          <Frame>
            <rect width={1080} height={1920} fill="#020202" />
            <GhostFace cx={540} cy={900} s={2.2 + prog(t, K.jump, K.card) * 0.5} t={t} mouth={1} />
          </Frame>
        </Camera>
      </Glitch>
    );
  }
  return (
    <Frame>
      <rect width={1080} height={1920} fill="#000" />
      <Smoke x={540} y={1950} t={t} amount={0.45} id="igSmoke" s={1.8} />
    </Frame>
  );
};

const Cue: React.FC<{ src: string; at: number; until?: number; vol?: number; fadeOut?: number }> = ({ src, at, until, vol = 1, fadeOut = 0 }) => {
  const { fps } = useVideoConfig();
  const dur = until !== undefined ? Math.max(1, Math.round((until - at) * fps)) : undefined;
  return (
    <Sequence from={Math.round(at * fps)} durationInFrames={dur} layout="none" name={src.split('/').pop()}>
      <Html5Audio src={staticFile(src)} volume={(f) => (fadeOut > 0 && until !== undefined ? Math.min(vol, vol * ((until - at - f / fps) / fadeOut)) : vol)} />
    </Sequence>
  );
};

const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {tl.segments.map((g) => (
        <Sequence key={g.id} from={Math.round(g.start * fps)} durationInFrames={Math.ceil(g.fileDuration * fps) + 3} layout="none" name={g.id}>
          <Html5Audio src={staticFile(g.file)} volume={g.id === 'igs1-end' ? 0.6 : 1} />
        </Sequence>
      ))}
      <Cue src="sound/ambience/night-crickets-loop.mp3" at={0} until={K.lightOut} vol={0.25} fadeOut={0.2} />
      <Cue src="sound/drones/low-drone-loop.wav" at={0} until={K.jump} vol={0.25} />
      <Cue src="soundeffect/risers/flame-out-swoosh.mp3" at={K.lightOut - 0.1} vol={0.5} />
      <Cue src="soundeffect/human/slow-heartbeat.mp3" at={K.lightOut + 0.3} until={K.photo + 0.5} vol={0.3} fadeOut={0.3} />
      <Cue src="soundeffect/glitch/short-impact-static.mp3" at={K.photo + 0.15} vol={0.5} />
      <Cue src="soundeffect/risers/reverse-riser.wav" at={K.jump - 1.4} vol={0.35} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.jump} until={K.card + 0.4} vol={1} fadeOut={0.3} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.jump} vol={0.9} />
      <Cue src="soundeffect/human/creature-scream.mp3" at={K.jump} until={K.card} vol={0.5} fadeOut={0.15} />
      <Cue src="sound/music/best2.mp3" at={K.card} until={END} vol={0.18} fadeOut={0.6} />
    </>
  );
};

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';
const text = (size: number, color = '#f4f4f4', font = FONT.caption): React.CSSProperties => ({
  position: 'absolute', left: 60, width: 960, textAlign: 'center', fontFamily: font, fontWeight: font === FONT.caption ? 800 : 400,
  fontSize: size, lineHeight: 1.25, color, textShadow: OUTLINE,
});
const fade = (t: number, a: number, b: number, f = 0.25) => interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  const top = fade(t, 0.1, K.photo, 0.3);
  if (top > 0) els.push(
    <div key="badge" style={{ position: 'absolute', top: 300, width: 1080, display: 'flex', justifyContent: 'center', opacity: top }}>
      <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 40, color: '#fff', padding: '10px 30px', borderRadius: 40, background: 'rgba(179,18,27,0.55)', textShadow: OUTLINE }}>
        🕯️ भाग 1 · 1 लाख व्यूज़ · 750 फ़ॉलोअर्स · शुक्रिया
      </div>
    </div>,
  );
  const p2 = fade(t, K.photo + 0.2, K.jump, 0.2);
  if (p2 > 0) els.push(<div key="p2" style={{ ...text(66, '#ff3b3b', FONT.title), top: 320, opacity: p2, textShadow: `0 0 24px rgba(255,40,40,0.6), ${OUTLINE}` }}>भाग 2 · आधा नियम</div>);
  if (t >= K.card) {
    const a = (d: number, len = 0.45) => interpolate(t, [K.card + d, K.card + d + len], [0, 1], clamp);
    els.push(
      <div key="c1" style={{ ...text(120, '#f4f4f4', FONT.title), top: 380, opacity: a(0) }}>जवाब मत देना</div>,
      <div key="c2" style={{ ...text(76, '#ff3b3b', FONT.title), top: 560, opacity: a(0.3), textShadow: `0 0 24px rgba(255,40,40,0.6), ${OUTLINE}` }}>भाग 2 · आधा नियम</div>,
      <div key="c3" style={{ ...text(56), top: 700, opacity: a(0.6) }}>जल्द आ रहा है…</div>,
      <div key="c4" style={{ ...text(74), top: 960, opacity: a(1.0) }}>@hauntedtoons.horror</div>,
      <div key="c5" style={{ position: 'absolute', top: 1090, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(1.3) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 58, color: '#fff', padding: '12px 48px', border: `4px solid ${RED}`, background: 'rgba(179,18,27,0.3)', transform: `scale(${1 + Math.sin(t * 5) * 0.04})`, textShadow: OUTLINE }}>
          FOLLOW करो
        </div>
      </div>,
      <div key="c6" style={{ ...text(46, '#cfd8e6'), top: 1250, opacity: a(1.7) }}>🔔 ताकि भाग 2 मिस न हो</div>,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}</AbsoluteFill>;
};

export const S1StoryTeaser: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <Flicker amount={0.05}><Shot t={t} /></Flicker>
      <ColorFlash t={t} at={K.jump} color={RED} peak={0.6} dur={0.45} />
      <Vignette strength={0.85} />
      <Grain opacity={0.08} />
      <Overlays t={t} />
      {t < K.jump ? <Captions t={t} tl={tl} hidden={[]} top={1180} /> : null}
      {t < K.card ? <div style={{ position: 'absolute', top: 1500, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 32, color: '#fff', opacity: 0.55, textShadow: OUTLINE }}>@hauntedtoons.horror</div> : null}
      <SoundDesign />
    </AbsoluteFill>
  );
};
