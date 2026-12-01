// Post-credit scene for the one-video YouTube cut of "जवाब मत देना" (16:9). "रुको… कहानी अभी बाकी है।" — one year later,
// 3:03 at night: at the well, below कमला — 1978 and अनिरुद्ध — 2026, a third line is being clawed in as we watch —
// the name gouged past reading, the year 2027. Lower down the moss scrapes away from older lines, names worn off,
// years left: 1952, 1931. Then Nani's cassette, side B: "कमला… पहली नहीं थी।" — the tape chews. Last, a theory card
// (whose is the third name? who came before Kamla?) with the channel, Subscribe and Instagram in the left column; the
// right half stays free for YouTube's end-screen elements. Leaves room for a sequel or a prequel.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import pcData from '../../generated/YTS1PC.json';
import { makeTimeline, type TimelineData } from '../../lib/timeline';
import { clamp, Flicker, Grain, Vignette } from '../../lib/effects';
import { FONT } from '../../lib/fonts';
import { TapeRecorder } from '../../lib/props2';
import { Well } from '../../lib/props3';
import { ChannelName, END_COL, InstaLine, Landscape, OUTLINE, SubscribeButton, YtBrand, YtCaptions, ytText as text } from '../../lib/yt';

const tl = makeTimeline(pcData as TimelineData);
const nani = tl.seg('pc-nani');

const K = {
  card: 2.6, well: 4.8, scratch: 6.0, scratched: 11.0, old: 12.8, oldDone: 15.6, black1: 16.4,
  tape: 17.0, play: 17.8, voice: 18.6, chew: 18.6 + nani.end + 0.3, black2: 24.5, theory: 25.2,
};
export const POSTCREDIT_SECONDS = K.theory + 12;
// Shared with the Instagram version (src/s1p5/PostCreditReel.tsx).
export { K as PC_K, tl as PC_TL };

const fade = (t: number, a: number, b: number, f = 0.3) => interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);
const span = (t: number, a: number, b: number) => { const p = Math.min(1, Math.max(0, (t - a) / (b - a))); return p * p * (3 - 2 * p); };

const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill><svg width={1080} height={1920} viewBox="0 0 1080 1920">{children}</svg></AbsoluteFill>
);

const Picture: React.FC<{ t: number }> = ({ t }) => {
  if (t >= K.well && t < K.black1) {
    const down = span(t, K.old - 0.2, K.old + 1.4);
    const op = Math.min(interpolate(t, [K.well, K.well + 0.6], [0, 1], clamp), interpolate(t, [K.black1 - 0.3, K.black1], [1, 0], clamp));
    return (
      <AbsoluteFill style={{ opacity: op }}>
        <Landscape focus={1345 + down * 80} scale={1.6 + span(t, K.well, K.old) * 0.3}>
          <Flicker amount={0.06}>
            <Stage><Well t={t} tod="night" slab={1} freshName={1} third={span(t, K.scratch, K.scratched)} old={span(t, K.old + 0.6, K.oldDone)} /></Stage>
          </Flicker>
        </Landscape>
      </AbsoluteFill>
    );
  }
  if (t >= K.tape && t < K.black2) {
    const op = Math.min(interpolate(t, [K.tape, K.tape + 0.5], [0, 1], clamp), interpolate(t, [K.black2 - 0.3, K.black2], [1, 0], clamp));
    const lamp = t > K.chew ? 0.55 + 0.45 * Math.abs(Math.sin(t * 23)) : 1;
    return (
      <AbsoluteFill style={{ opacity: op }}>
        <Landscape focus={1000} scale={1.25 + span(t, K.tape, K.black2) * 0.2}>
          <Stage><TapeRecorder t={t} playing={t > K.play && t < K.chew + 0.8} lamp={lamp} chewed={span(t, K.chew, K.chew + 1.2)} label="B · मत सुनना" /></Stage>
        </Landscape>
      </AbsoluteFill>
    );
  }
  if (t >= K.theory) {
    // The well again, faint, behind the theory card: three names and the older lines.
    return (
      <AbsoluteFill style={{ opacity: 0.28 * interpolate(t, [K.theory, K.theory + 1], [0, 1], clamp) }}>
        <Landscape focus={1360} scale={1.5}><Stage><Well t={t} tod="night" slab={1} freshName={1} third={1} old={1} /></Stage></Landscape>
      </AbsoluteFill>
    );
  }
  return null;
};

const Words: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  const wait = fade(t, 0.3, 2.4);
  if (wait > 0) els.push(<div key="w" style={{ ...text(64, '#cfc8bb'), top: 470, opacity: wait }}>रुको… कहानी अभी बाक़ी है।</div>);
  const card = fade(t, K.card, K.well, 0.35);
  if (card > 0) els.push(
    <div key="c1" style={{ ...text(110, '#f3efe6', FONT.title), fontWeight: 400, top: 380, opacity: card }}>एक साल बाद…</div>,
    <div key="c2" style={{ ...text(56, '#E0242E'), top: 560, opacity: card, letterSpacing: 4 }}>रात 3:03</div>,
  );
  if (t >= K.voice && t < K.chew + 0.6) els.push(<YtCaptions key="cap" t={t - K.voice} tl={tl} hidden={[]} />);
  if (t >= K.theory) {
    const a = (d: number, len = 0.5) => interpolate(t, [K.theory + d, K.theory + d + len], [0, 1], clamp);
    els.push(
      <div key="e0" style={{ ...text(42, '#cfc8bb'), ...END_COL, top: 80, opacity: a(0.2) }}>कहानी… अभी ख़त्म नहीं हुई।</div>,
      <div key="e1" style={{ ...text(96, '#f3efe6', FONT.title), ...END_COL, fontWeight: 400, top: 140, opacity: a(0.6), textShadow: `0 0 40px rgba(179,18,27,0.8), ${OUTLINE}` }}>कुएँ पर तीसरा नाम</div>,
      <div key="e2" style={{ ...text(110, '#E0242E', FONT.title), ...END_COL, fontWeight: 400, top: 250, opacity: a(1.0), textShadow: `0 0 34px rgba(224,36,46,0.75), ${OUTLINE}` }}>किसका है?</div>,
      <div key="e3" style={{ ...text(50, '#EBD3A4'), ...END_COL, top: 410, opacity: a(1.8) }}>और कमला से पहले… कौन था?</div>,
      <div key="e4" style={{ ...text(46), ...END_COL, top: 485, opacity: a(2.6) }}>👇 अपनी theory कमेंट में लिखो</div>,
      <ChannelName key="ch" top={590} opacity={a(3.2)} />,
      <SubscribeButton key="sub" t={t} top={695} opacity={a(3.5)} />,
      <InstaLine key="ig" top={835} opacity={a(4.0)} />,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}</AbsoluteFill>;
};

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

const F = 'soundeffect/foley/';
// seconds: how long the scene runs (the theory card is shorter on Instagram).
export const PostCreditSound: React.FC<{ seconds?: number }> = ({ seconds = POSTCREDIT_SECONDS }) => {
  const { fps } = useVideoConfig();
  return (
    <>
      <Cue src="sound/drones/low-drone-loop.wav" at={0} until={seconds} vol={0.22} loop fadeIn={1} fadeOut={2.5} />
      <Cue src={`${F}clock-tick-tock.mp3`} at={K.card} until={K.well + 0.2} vol={0.35} fadeOut={0.3} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.well} vol={0.5} />
      {/* The well: wind, and nails on stone. */}
      <Cue src="sound/ambience/scary-graveyard-wind.mp3" at={K.well} until={K.black1} vol={0.22} fadeIn={0.8} fadeOut={0.4} />
      {[0, 1.25, 2.5, 3.75].map((d) => <Cue key={d} src={`${F}nail-scratch.wav`} at={K.scratch + d} vol={0.55} />)}
      <Cue src="soundeffect/impacts/glass-hit-suspense.mp3" at={K.scratched + 0.1} vol={0.45} />
      <Cue src={`${F}soil-shift.wav`} at={K.old + 0.6} vol={0.5} />
      <Cue src={`${F}nail-scratch.wav`} at={K.old + 1.2} vol={0.4} />
      <Cue src="soundeffect/human/single-heartbeat.mp3" at={K.oldDone - 0.2} vol={0.5} />
      <Cue src="soundeffect/glitch/short-impact-static.mp3" at={K.black1} vol={0.45} />
      {/* Side B. */}
      <Cue src={`${F}cassette-player.mp3`} at={K.play - 0.2} until={K.play + 0.8} vol={0.5} fadeOut={0.2} />
      <Cue src="soundeffect/glitch/tape-hiss.wav" at={K.play} until={K.chew + 0.6} vol={0.25} loop fadeOut={0.2} />
      <Sequence from={Math.round(K.voice * fps)} layout="none" name="pc-nani"><Html5Audio src={staticFile(nani.file)} /></Sequence>
      <Cue src="soundeffect/glitch/tape-chew.wav" at={K.chew} vol={0.6} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.black2} until={K.black2 + 1} vol={0.8} fadeOut={0.4} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.black2} vol={0.8} />
      {/* Theory card: far away, Maa still calling. */}
      <Cue src="story1/voiceover/part1/fx/s10-loop-call.wav" at={Math.min(K.theory + 7, seconds - 2.2)} vol={0.35} />
    </>
  );
};

export const PostCredit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <Picture t={t} />
      <Vignette />
      <Grain />
      <Words t={t} />
      <YtBrand />
      <PostCreditSound />
    </AbsoluteFill>
  );
};
