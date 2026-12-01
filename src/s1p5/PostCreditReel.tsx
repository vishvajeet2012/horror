// The post-credit scene of जवाब मत देना for Instagram (9:16), played after Part 5: the same beats, timing and sound as
// the YouTube cut's (src/yt/s1-full/PostCredit.tsx) — "रुको… कहानी अभी बाक़ी है।", one year later at 3:03 a third name
// clawed into the well (2027, the name gouged past reading), the moss scraped off older lines (1952, 1931), Nani's
// cassette, side B: "कमला… पहली नहीं थी।" — framed for the reel, ending on a shorter theory card with FOLLOW करो.
// Text stays inside the Reel's safe area.
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { clamp, Flicker, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { RED } from '../lib/props';
import { TapeRecorder } from '../lib/props2';
import { Well } from '../lib/props3';
import { ReelBrand, ReelSocials } from '../lib/socials';
import { PC_K as K, PC_TL as tl, PostCreditSound } from '../yt/s1-full/PostCredit';

export const PC_REEL_SECONDS = K.theory + 7;

const fade = (t: number, a: number, b: number, f = 0.3) => interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);
const span = (t: number, a: number, b: number) => { const p = Math.min(1, Math.max(0, (t - a) / (b - a))); return p * p * (3 - 2 * p); };
const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';
const redGlow = `0 0 24px rgba(255,40,40,0.6), ${OUTLINE}`;
const text = (size: number, color = '#f4f4f4', font = FONT.caption): React.CSSProperties => ({
  position: 'absolute', left: 60, width: 960, textAlign: 'center', fontFamily: font, fontWeight: font === FONT.caption ? 800 : 400,
  fontSize: size, lineHeight: 1.25, color, textShadow: OUTLINE,
});

// The well's face, close: zoom z around stage-y `focus`.
const Close: React.FC<{ z: number; focus: number; children: React.ReactNode }> = ({ z, focus, children }) => (
  <g transform={`translate(540 960) scale(${z}) translate(-540 ${-focus})`}>{children}</g>
);

const Picture: React.FC<{ t: number }> = ({ t }) => {
  if (t >= K.well && t < K.black1) {
    const down = span(t, K.old - 0.2, K.old + 1.4);
    const op = Math.min(interpolate(t, [K.well, K.well + 0.6], [0, 1], clamp), interpolate(t, [K.black1 - 0.3, K.black1], [1, 0], clamp));
    return (
      <g opacity={op}>
        <Close z={1.6 + span(t, K.well, K.old) * 0.25} focus={1330 + down * 110}>
          <Well t={t} tod="night" slab={1} freshName={1} third={span(t, K.scratch, K.scratched)} old={span(t, K.old + 0.6, K.oldDone)} />
        </Close>
      </g>
    );
  }
  if (t >= K.tape && t < K.black2) {
    const op = Math.min(interpolate(t, [K.tape, K.tape + 0.5], [0, 1], clamp), interpolate(t, [K.black2 - 0.3, K.black2], [1, 0], clamp));
    const lamp = t > K.chew ? 0.55 + 0.45 * Math.abs(Math.sin(t * 23)) : 1;
    return (
      <g opacity={op}>
        <Close z={1.15 + span(t, K.tape, K.black2) * 0.15} focus={1000}>
          <TapeRecorder t={t} playing={t > K.play && t < K.chew + 0.8} lamp={lamp} chewed={span(t, K.chew, K.chew + 1.2)} label="B · मत सुनना" />
        </Close>
      </g>
    );
  }
  if (t >= K.theory) {
    return (
      <g opacity={0.3 * interpolate(t, [K.theory, K.theory + 1], [0, 1], clamp)}>
        <Close z={1.4} focus={1300}><Well t={t} tod="night" slab={1} freshName={1} third={1} old={1} /></Close>
      </g>
    );
  }
  return null;
};

const Words: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  const wait = fade(t, 0.3, 2.4);
  if (wait > 0) els.push(<div key="w" style={{ ...text(66, '#cfc8bb'), top: 860, opacity: wait }}>रुको…<br />कहानी अभी बाक़ी है।</div>);
  const card = fade(t, K.card, K.well, 0.35);
  if (card > 0) els.push(
    <div key="c1" style={{ ...text(120, '#f3efe6', FONT.title), top: 780, opacity: card }}>एक साल बाद…</div>,
    <div key="c2" style={{ ...text(60, '#E0242E'), top: 960, opacity: card, letterSpacing: 4 }}>रात 3:03</div>,
  );
  if (t >= K.voice && t < K.chew + 0.6) els.push(<Captions key="cap" t={t - K.voice} tl={tl} hidden={[]} top={1430} />);
  if (t >= K.theory) {
    const a = (d: number, len = 0.45) => interpolate(t, [K.theory + d, K.theory + d + len], [0, 1], clamp);
    els.push(
      <div key="e0" style={{ ...text(46, '#cfc8bb'), top: 300, opacity: a(0.1) }}>कहानी… अभी ख़त्म नहीं हुई।</div>,
      <div key="e1" style={{ ...text(104, '#f3efe6', FONT.title), top: 380, opacity: a(0.4), textShadow: `0 0 40px rgba(179,18,27,0.8), ${OUTLINE}` }}>कुएँ पर तीसरा नाम</div>,
      <div key="e2" style={{ ...text(124, '#E0242E', FONT.title), top: 510, opacity: a(0.8), textShadow: redGlow }}>किसका है?</div>,
      <div key="e3" style={{ ...text(58, '#EBD3A4'), top: 700, opacity: a(1.4) }}>और कमला से पहले… कौन था?</div>,
      <div key="e4" style={{ ...text(54), top: 800, opacity: a(2.0) }}>👇 अपनी theory कमेंट में लिखो</div>,
      <div key="e5" style={{ position: 'absolute', top: 930, width: 1080, display: 'flex', justifyContent: 'center', opacity: a(2.6) }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 70, color: '#fff', padding: '12px 52px', borderRadius: 18, border: `4px solid ${RED}`, background: 'rgba(179,18,27,0.3)', textShadow: OUTLINE, transform: `scale(${1 + Math.sin(t * 5) * 0.03})` }}>FOLLOW करो</div>
      </div>,
      <ReelSocials key="so" top={1095} opacity={a(3.0)} />,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<ReelBrand /></AbsoluteFill>;
};

export const PostCreditReel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <Flicker amount={0.05}>
        <AbsoluteFill><svg width={1080} height={1920} viewBox="0 0 1080 1920"><Picture t={t} /></svg></AbsoluteFill>
      </Flicker>
      <Vignette />
      <Grain />
      <Words t={t} />
      <PostCreditSound seconds={PC_REEL_SECONDS} />
    </AbsoluteFill>
  );
};
