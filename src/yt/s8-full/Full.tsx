// Story 8 ("नाख़ून मत काटना" — Chapter 1 Complete Horror Film) — 1080p Full-Screen YouTube Cut (1920x1080 @ 30fps).
// Combines ColdOpen (P1 Hook) -> ChannelIntro -> TitleCard -> Acts 1..5 seamlessly (no vertical pillarbox bars,
// skipping inter-part recaps/hooks/reels CTAs, preserving every scare, counter & the Chapter 2 cliffhanger) -> 14s EndCard.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Camera, clamp, Flicker, Grain, Vignette } from '../../lib/effects';
import { FONT } from '../../lib/fonts';
import { S8AmavasFinaleScene, S8HookCutScene } from '../../lib/s8-scenes';
import { ChannelName, END_COL, InstaLine, Landscape, OUTLINE, SubscribeButton } from '../../lib/yt';
import { K as K1 } from '../../s8p1/Part1';
import { K as K2 } from '../../s8p2/Part2';
import { K as K3 } from '../../s8p3/Part3';
import { K as K4 } from '../../s8p4/Part4';
import { K as K5 } from '../../s8p5/Part5';
import { ChannelIntro, INTRO_SECONDS } from '../ChannelIntro';
import { YtS8Part1 } from '../s8/Part1';
import { YtS8Part2 } from '../s8/Part2';
import { YtS8Part3 } from '../s8/Part3';
import { YtS8Part4 } from '../s8/Part4';
import { YtS8Part5 } from '../s8/Part5';
import { S8_YT_RED, S8_YT_RED_GLOW, YtS8Brand } from '../s8/shell';

export const S8FULL_FPS = 30;
const f = (s: number) => Math.round(s * S8FULL_FPS);

const TITLE_SECONDS = 3.8;
const END_SECONDS = 14;
const SEAM_GAP = 0.25;

type FixedPiece = { id: string; kind: 'intro' | 'title' | 'end'; dur: number; gapAfter?: number };
type PartPiece = { id: string; kind: 'p1' | 'p2' | 'p3' | 'p4' | 'p5'; from: number; to: number; gapAfter?: number; fadeIn?: number; fadeOut?: number };
type Piece = PartPiece | FixedPiece;

const isFixed = (p: Piece): p is FixedPiece => p.kind === 'intro' || p.kind === 'title' || p.kind === 'end';
const lenSec = (p: Piece): number => (isFixed(p) ? p.dur : p.to - p.from);

const PIECES: Piece[] = [
  { id: 'coldopen', kind: 'p1', from: 0, to: K1.title, fadeIn: 0, fadeOut: 0.35, gapAfter: 0.1 },
  { id: 'intro', kind: 'intro', dur: INTRO_SECONDS, gapAfter: 0.1 },
  { id: 'title', kind: 'title', dur: TITLE_SECONDS, gapAfter: 0.15 },
  { id: 'act1', kind: 'p1', from: K1.titleEnd, to: K1.black + 0.5, fadeIn: 0.3, fadeOut: 0.4, gapAfter: SEAM_GAP },
  { id: 'act2', kind: 'p2', from: K2.sepia, to: K2.black + 0.5, fadeIn: 0.3, fadeOut: 0.4, gapAfter: SEAM_GAP },
  { id: 'act3', kind: 'p3', from: K3.nani, to: K3.black + 0.5, fadeIn: 0.3, fadeOut: 0.4, gapAfter: SEAM_GAP },
  { id: 'act4', kind: 'p4', from: K4.rules, to: K4.black + 0.5, fadeIn: 0.3, fadeOut: 0.4, gapAfter: SEAM_GAP },
  { id: 'act5', kind: 'p5', from: K5.bound, to: K5.endCard, fadeIn: 0.3, fadeOut: 0.45, gapAfter: 0.2 },
  { id: 'end', kind: 'end', dur: END_SECONDS, gapAfter: 0 },
];

type Scheduled = { piece: Piece; at: number; startSec: number; len: number };
export const SCHEDULE: Scheduled[] = [];
let cursor = 0;
for (const piece of PIECES) {
  const sec = lenSec(piece);
  const len = f(sec);
  SCHEDULE.push({ piece, at: cursor, startSec: cursor / S8FULL_FPS, len });
  cursor += len + f(piece.gapAfter ?? 0);
}
export const S8FULL_FRAMES = cursor;
export const S8FULL_SECONDS = cursor / S8FULL_FPS;

// All 15 jump-scare peaks mapped into continuous S8YTFull timeline seconds (used for audio_check QA)
const mapAt = (id: string, localSec: number): number => {
  const s = SCHEDULE.find((x) => x.piece.id === id);
  if (!s) return 0;
  const from = isFixed(s.piece) ? 0 : s.piece.from;
  return Number((s.startSec + (localSec - from)).toFixed(2));
};

export const S8_YT_SCARES: number[] = [
  mapAt('act1', K1.js1),
  mapAt('act1', K1.js2),
  mapAt('act1', K1.js3),
  mapAt('act2', K2.js1),
  mapAt('act2', K2.js2),
  mapAt('act2', K2.js3),
  mapAt('act3', K3.js1),
  mapAt('act3', K3.js2),
  mapAt('act3', K3.js3),
  mapAt('act4', K4.js1),
  mapAt('act4', K4.js2),
  mapAt('act4', K4.js3),
  mapAt('act5', K5.js1),
  mapAt('act5', K5.js2),
  mapAt('act5', K5.js3),
  mapAt('act5', K5.js4),
];

const TitleCard: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / S8FULL_FPS;
  const fadeIO = interpolate(t, [0, 0.35, TITLE_SECONDS - 0.45, TITLE_SECONDS], [0, 1, 1, 0], clamp);
  const subFade = interpolate(t, [0.45, 0.85, TITLE_SECONDS - 0.45, TITLE_SECONDS], [0, 1, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: '#030407', overflow: 'hidden', opacity: fadeIO }}>
      <Flicker amount={0.04}>
        <Camera progress={t / TITLE_SECONDS} zoom={[1.05, 1.12]} shake={1.8}>
          <Landscape focus={1280}>
            <AbsoluteFill style={{ filter: 'brightness(0.55) contrast(1.12)' }}>
              <svg width={1080} height={1920} viewBox="0 0 1080 1920">
                <S8HookCutScene t={t} redPulse={0.45} snagPull={0.5} />
              </svg>
            </AbsoluteFill>
          </Landscape>
        </Camera>
      </Flicker>
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 48%, rgba(180,16,24,0.26) 0%, rgba(3,4,7,0.86) 80%)',
        }}
      />
      <Vignette strength={0.9} />
      <Grain opacity={0.08} />
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', pointerEvents: 'none' }}>
        <div
          style={{
            fontFamily: FONT.caption,
            fontWeight: 800,
            fontSize: 38,
            color: '#ff9a3d',
            letterSpacing: 6,
            textShadow: OUTLINE,
            opacity: subFade,
            marginBottom: 14,
          }}
        >
          CHAPTER 1 · पूरी कहानी
        </div>
        <div
          style={{
            fontFamily: FONT.title,
            fontWeight: 800,
            fontSize: 138,
            color: '#f7eee2',
            lineHeight: 1.15,
            textShadow: `0 0 42px rgba(224,36,46,0.55), ${OUTLINE}`,
            transform: `scale(${1.06 - 0.06 * interpolate(t, [0, 0.7], [0, 1], clamp)})`,
          }}
        >
          नाख़ून मत काटना
        </div>
        <div
          style={{
            marginTop: 22,
            padding: '10px 34px',
            borderRadius: 14,
            background: 'rgba(115,10,16,0.72)',
            border: '3px solid #c0141c',
            fontFamily: FONT.caption,
            fontWeight: 800,
            fontSize: 40,
            color: '#fff',
            textShadow: OUTLINE,
            opacity: subFade,
          }}
        >
          🔴 नाख़ून: 0/20
        </div>
        <div
          style={{
            marginTop: 34,
            fontFamily: FONT.caption,
            fontWeight: 800,
            fontSize: 30,
            color: '#cfd8e6',
            textShadow: OUTLINE,
            opacity: subFade * 0.9,
          }}
        >
          🎧 हेडफ़ोन लगाकर अँधेरे में देखें
        </div>
      </AbsoluteFill>
      <YtS8Brand />
      <Sequence from={0} layout="none">
        <Html5Audio src={staticFile('soundeffect/impacts/sub-boom.wav')} volume={0.55} />
      </Sequence>
      <Sequence from={0} durationInFrames={f(TITLE_SECONDS)} layout="none">
        <Html5Audio
          src={staticFile('sound/drones/low-drone-loop.wav')}
          loop
          volume={(fr) =>
            Math.max(
              0,
              0.22 *
                Math.min(1, fr / S8FULL_FPS / 0.35) *
                Math.min(1, (TITLE_SECONDS - fr / S8FULL_FPS) / 0.45),
            )
          }
        />
      </Sequence>
    </AbsoluteFill>
  );
};

const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / S8FULL_FPS;
  const inFade = interpolate(t, [0, 0.55], [0, 1], clamp);
  const outFade = interpolate(t, [END_SECONDS - 0.9, END_SECONDS], [1, 0], clamp);
  const a = (d: number, len = 0.45) => interpolate(t, [d, d + len], [0, 1], clamp) * outFade;
  return (
    <AbsoluteFill style={{ background: '#030407', overflow: 'hidden', opacity: inFade }}>
      <Camera progress={t / END_SECONDS} zoom={[1.05, 1.15]} shake={1.4}>
        <Landscape focus={1330}>
          <AbsoluteFill style={{ filter: 'brightness(0.82) contrast(1.08)' }}>
            <svg width={1080} height={1920} viewBox="0 0 1080 1920">
              <S8AmavasFinaleScene t={t} mode="burn-heal-end" progress={0.74} />
            </svg>
          </AbsoluteFill>
        </Landscape>
      </Camera>
      {/* Left gradient scrim leaves right half unobstructed for clickable YouTube End Screen elements */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(90deg, rgba(3,4,7,0.92) 0%, rgba(3,4,7,0.78) 54%, rgba(3,4,7,0.32) 100%)',
        }}
      />
      <Vignette strength={0.86} />
      <Grain opacity={0.075} />

      <div style={{ position: 'absolute', top: 108, ...END_COL, display: 'flex', justifyContent: 'center', opacity: a(0.15) }}>
        <div
          style={{
            fontFamily: FONT.caption,
            fontWeight: 800,
            fontSize: 32,
            color: '#fff',
            padding: '8px 26px',
            borderRadius: 12,
            border: '3px solid #c0141c',
            background: 'rgba(110,10,16,0.74)',
            textShadow: OUTLINE,
            boxShadow: '0 0 22px rgba(224,36,46,0.45)',
            letterSpacing: 1,
          }}
        >
          🔴 चौंसठ का बंधन टूटा · …बीस
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          top: 215,
          ...END_COL,
          textAlign: 'center',
          fontFamily: FONT.title,
          fontWeight: 800,
          fontSize: 66,
          lineHeight: 1.2,
          color: S8_YT_RED,
          textShadow: S8_YT_RED_GLOW,
          opacity: a(0.4),
        }}
      >
        CHAPTER 2 जल्द आ रहा है…
      </div>
      <div
        style={{
          position: 'absolute',
          top: 345,
          ...END_COL,
          textAlign: 'center',
          fontFamily: FONT.caption,
          fontWeight: 800,
          fontSize: 44,
          lineHeight: 1.35,
          color: '#f4eee6',
          textShadow: OUTLINE,
          opacity: a(0.8),
        }}
      >
        1964 का आख़िरी बंधन जल गया… अब “…बीस” के बाद क्या होगा?
      </div>
      <ChannelName top={520} opacity={a(1.2)} />
      <SubscribeButton t={t} top={650} opacity={a(1.5)} />
      <InstaLine top={810} opacity={a(1.9)} />
      <YtS8Brand />

      <Sequence from={0} durationInFrames={f(END_SECONDS)} layout="none">
        <Html5Audio
          src={staticFile('sound/music/haunted-slow-orchestra.mp3')}
          loop
          volume={(fr) =>
            Math.max(
              0,
              0.32 *
                Math.min(1, fr / S8FULL_FPS / 0.8) *
                Math.min(1, (END_SECONDS - fr / S8FULL_FPS) / 1.1),
            )
          }
        />
      </Sequence>
      <Sequence from={0} durationInFrames={f(END_SECONDS)} layout="none">
        <Html5Audio
          src={staticFile('sound/ambience/crickets-night-nature.mp3')}
          loop
          volume={(fr) =>
            Math.max(
              0,
              0.16 *
                Math.min(1, fr / S8FULL_FPS / 0.8) *
                Math.min(1, (END_SECONDS - fr / S8FULL_FPS) / 1.0),
            )
          }
        />
      </Sequence>
    </AbsoluteFill>
  );
};

// Soft low-drone bridge centered on every act cut so scene fades stay smoothly inked above -55 dB
const SeamBridgeAudio: React.FC = () => (
  <>
    {SCHEDULE.slice(0, -1).map((item, idx) => {
      const seamFrame = item.at + item.len;
      const bridgeStart = Math.max(0, seamFrame - f(0.5));
      const bridgeDur = f(1.3);
      return (
        <Sequence key={`br-${idx}`} from={bridgeStart} durationInFrames={bridgeDur} layout="none">
          <Html5Audio
            src={staticFile('sound/drones/low-drone-loop.wav')}
            loop
            volume={(fr) => {
              const p = bridgeDur > 0 ? fr / bridgeDur : 0;
              return Math.max(0, 0.14 * Math.sin(Math.min(1, Math.max(0, p)) * Math.PI));
            }}
          />
        </Sequence>
      );
    })}
  </>
);

const renderPiece = (p: Piece) => {
  if (isFixed(p)) {
    if (p.kind === 'intro') return <ChannelIntro />;
    if (p.kind === 'title') return <TitleCard />;
    return <EndCard />;
  }
  const slice = { from: p.from, to: p.to, fadeIn: p.fadeIn, fadeOut: p.fadeOut };
  const Comp =
    p.kind === 'p1'
      ? YtS8Part1
      : p.kind === 'p2'
        ? YtS8Part2
        : p.kind === 'p3'
          ? YtS8Part3
          : p.kind === 'p4'
            ? YtS8Part4
            : YtS8Part5;
  return <Comp slice={slice} />;
};

export const YtS8Full: React.FC = () => (
  <AbsoluteFill style={{ background: '#030407' }}>
    {SCHEDULE.map(({ piece, at, len }) => {
      const from = isFixed(piece) ? 0 : piece.from;
      return (
        <Sequence key={piece.id} from={at} durationInFrames={len}>
          <Sequence from={-f(from)}>{renderPiece(piece)}</Sequence>
        </Sequence>
      );
    })}
    <SeamBridgeAudio />
  </AbsoluteFill>
);

