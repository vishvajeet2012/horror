// Instagram Story (~19s) announcing that उतारा (Story 5) Full Story (8:40) is uploaded on YouTube, set inside
// Story 1's own environment (Door, Courtyard, Nani's framed portrait, GhostFace, Smoke) and Story 1's voices
// (Maa's call, Aaru/janam narrator, and Nani's whisper-around warning). All UI sits inside the IG Story safe zone.
import React from 'react';
import { AbsoluteFill, Html5Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import tlData from '../generated/IGS5YT.json';
import { makeTimeline, type TimelineData } from '../lib/timeline';
import { Camera, clamp, ColorFlash, Flicker, Glitch, Grain, Vignette } from '../lib/effects';
import { Captions } from '../lib/captions';
import { FONT } from '../lib/fonts';
import { Courtyard, Door, RED, Smoke } from '../lib/props';
import { GhostFace } from '../lib/props5';
import { Frame, prog, smooth } from '../lib/shot-utils';

const tl = makeTimeline(tlData as TimelineData);
const s = tl.seg;
const END = tl.duration;

const K = {
  yt: s('uy-intro').end + 0.15, // 6.175s: Story 1 courtyard + floating YouTube Utaara card
  lightOut: s('uy-upload').end + 0.15,
  photo: s('uy-nani').start - 0.3, // 9.335s: Nani's portrait zooms in
  jump: s('uy-nani').end + 0.1, // 14.634s: ⚡ GhostFace jump scare
  card: s('uy-cta').start - 0.05, // 15.134s: black smoky End Card + YouTube watch CTA
};

const Shot: React.FC<{ t: number }> = ({ t }) => {
  if (t < K.yt) {
    // Story 1's locked door at night with warm light spilling under the threshold.
    const under = 0.92 - 0.25 * smooth(prog(t, K.yt - 0.9, K.yt));
    return (
      <Camera progress={prog(t, 0, K.yt)} zoom={[1.0, 1.16]} origin="50% 72%" shake={4.5}>
        <Frame>
          <Door t={t} under={under} crack={under * 0.5} moon={0.18} dark={0.18} />
        </Frame>
      </Camera>
    );
  }
  if (t < K.photo) {
    // Story 1's village courtyard + flickering diya in the background behind the YouTube video card.
    const dim = 0.42 + 0.25 * smooth(prog(t, K.yt, K.yt + 0.4));
    return (
      <Camera progress={prog(t, K.yt, K.photo)} zoom={[1.04, 1.12]} origin="50% 62%" shake={3}>
        <Frame>
          <Courtyard t={t} diyaLit={1} smoke={0.55} eyes={0} red={0} smile={0} />
          <rect width={1080} height={1920} fill="#020306" opacity={dim} />
        </Frame>
      </Camera>
    );
  }
  if (t < K.jump) {
    // Push in onto Nani's framed portrait on the courtyard wall: eyes open, smile widens red.
    const line = s('uy-nani');
    const eyes = smooth(prog(t, line.start - 0.25, line.start + 0.1));
    const red = prog(t, line.start, line.end);
    const g = t > line.start - 0.25 && t < line.start - 0.05 ? 1 : 0;
    return (
      <Glitch intensity={g}>
        <Camera progress={prog(t, K.photo, K.jump)} zoom={[1.9, 2.7]} origin="50% 57.5%" shake={6}>
          <Frame>
            <Courtyard t={t} diyaLit={0} smoke={0.55} eyes={eyes} red={red} smile={red} />
          </Frame>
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
      <rect width={1080} height={1920} fill="#020306" />
      <Smoke x={540} y={1950} t={t} amount={0.48} id="uytSmoke" s={1.8} />
    </Frame>
  );
};

const Cue: React.FC<{ src: string; at: number; until?: number; vol?: number; fadeOut?: number }> = ({
  src,
  at,
  until,
  vol = 1,
  fadeOut = 0,
}) => {
  const { fps } = useVideoConfig();
  const dur = until !== undefined ? Math.max(1, Math.round((until - at) * fps)) : undefined;
  return (
    <Sequence from={Math.round(at * fps)} durationInFrames={dur} layout="none" name={src.split('/').pop()}>
      <Html5Audio
        src={staticFile(src)}
        volume={(f) => (fadeOut > 0 && until !== undefined ? Math.min(vol, vol * ((until - at - f / fps) / fadeOut)) : vol)}
      />
    </Sequence>
  );
};

const SoundDesign: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      {tl.segments.map((g) => (
        <Sequence key={g.id} from={Math.round(g.start * fps)} durationInFrames={Math.ceil(g.fileDuration * fps) + 3} layout="none" name={g.id}>
          <Html5Audio src={staticFile(g.file)} volume={1} />
        </Sequence>
      ))}
      <Cue src="sound/ambience/night-crickets-loop.mp3" at={0} until={K.photo} vol={0.24} fadeOut={0.25} />
      <Cue src="sound/drones/low-drone-loop.wav" at={0} until={K.jump} vol={0.22} fadeOut={0.2} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.yt} vol={0.45} />
      <Cue src="soundeffect/risers/flame-out-swoosh.mp3" at={K.lightOut - 0.1} vol={0.45} />
      <Cue src="soundeffect/human/slow-heartbeat.mp3" at={K.photo} until={K.jump} vol={0.28} fadeOut={0.2} />
      <Cue src="soundeffect/glitch/short-impact-static.mp3" at={K.photo + 0.05} vol={0.45} />
      <Cue src="soundeffect/risers/reverse-riser.wav" at={K.jump - 1.3} vol={0.35} />
      <Cue src="soundeffect/impacts/hard-horror-hit.mp3" at={K.jump} until={K.card + 0.3} vol={1} fadeOut={0.25} />
      <Cue src="soundeffect/impacts/sub-boom.wav" at={K.jump} vol={0.85} />
      <Cue src="soundeffect/human/creature-scream.mp3" at={K.jump} until={K.card} vol={0.45} fadeOut={0.15} />
      <Cue src="sound/music/best2.mp3" at={K.card} until={END} vol={0.18} fadeOut={0.7} />
    </>
  );
};

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';
const redGlow = `0 0 24px rgba(255,40,40,0.65), ${OUTLINE}`;
const text = (size: number, color = '#f4f4f4', font = FONT.caption): React.CSSProperties => ({
  position: 'absolute',
  left: 60,
  width: 960,
  textAlign: 'center',
  fontFamily: font,
  fontWeight: font === FONT.caption ? 800 : 400,
  fontSize: size,
  lineHeight: 1.25,
  color,
  textShadow: OUTLINE,
});
const fade = (t: number, a: number, b: number, f = 0.25) => interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);

// Floating clean YouTube video player card featuring the user's Utaara thumbnail/player art.
const YouTubePlayerCard: React.FC<{ t: number; op: number; scale?: number; top?: number }> = ({
  t,
  op,
  scale = 1,
  top = 490,
}) => {
  const pulse = 1 + 0.04 * Math.sin(t * 6);
  return (
    <div
      style={{
        position: 'absolute',
        left: 70,
        top,
        width: 940,
        opacity: op,
        transform: `scale(${scale * (0.94 + 0.06 * op)})`,
        transformOrigin: '50% 0%',
        borderRadius: 28,
        background: 'rgba(14, 15, 20, 0.94)',
        border: '3px solid rgba(255, 42, 42, 0.55)',
        boxShadow: '0 22px 70px rgba(0, 0, 0, 0.92), 0 0 45px rgba(224, 36, 46, 0.35)',
        overflow: 'hidden',
      }}
    >
      <div style={{ position: 'relative', width: 940, height: 480 }}>
        <Img src={staticFile('story5/utaara-yt-preview.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        {/* Pulsing YouTube Play icon badge on top of card */}
        <div
          style={{
            position: 'absolute',
            right: 20,
            bottom: 18,
            fontFamily: FONT.caption,
            fontWeight: 800,
            fontSize: 30,
            color: '#fff',
            background: 'rgba(0,0,0,0.82)',
            padding: '4px 14px',
            borderRadius: 10,
            transform: `scale(${pulse})`,
          }}
        >
          8:40
        </div>
      </div>
      <div style={{ padding: '22px 28px 26px', textAlign: 'left' }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 38, color: '#ffffff', lineHeight: 1.3 }}>
          उतारा: इसे कभी मत लाँघना! 😱
        </div>
        <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 28, color: '#cfd8e6' }}>
            <span style={{ color: '#ff3030' }}>▶</span> Haunted Toons | Horror Stories
          </div>
          <div
            style={{
              fontFamily: FONT.caption,
              fontWeight: 800,
              fontSize: 26,
              color: '#fff',
              background: '#c3121b',
              padding: '6px 18px',
              borderRadius: 12,
            }}
          >
            FULL STORY
          </div>
        </div>
      </div>
    </div>
  );
};

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];

  // Frame 0 hook badge + title over Story 1 door (IG Story safe zone y 260..1500)
  const hk = fade(t, -1, K.yt, 0.25);
  if (hk > 0) {
    els.push(
      <div key="b0" style={{ position: 'absolute', top: 285, width: 1080, display: 'flex', justifyContent: 'center', opacity: hk }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 38, color: '#fff', padding: '10px 30px', borderRadius: 40, background: 'rgba(179,18,27,0.65)', textShadow: OUTLINE }}>
          🕯️ चौथा कंधा के बाद…
        </div>
      </div>,
      <div key="h0" style={{ ...text(84, '#f4f4f4', FONT.title), top: 410, opacity: hk }}>
        चौथा कंधा देख लिया?
      </div>,
      <div key="h1" style={{ ...text(94, '#ff3b3b', FONT.title), top: 530, opacity: hk, textShadow: redGlow }}>
        अब इसे मत लाँघना!
      </div>,
    );
  }

  // YouTube announcement scene
  const ytOp = fade(t, K.yt, K.photo, 0.25);
  if (ytOp > 0) {
    els.push(
      <div key="yb" style={{ position: 'absolute', top: 310, width: 1080, display: 'flex', justifyContent: 'center', opacity: ytOp }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 44, color: '#fff', padding: '10px 34px', borderRadius: 40, background: '#c3121b', boxShadow: '0 0 30px rgba(255,30,30,0.6)', textShadow: OUTLINE }}>
          ▶ YOUTUBE पर आ गया है!
        </div>
      </div>,
      <YouTubePlayerCard key="yc" t={t} op={ytOp} top={470} />,
    );
  }

  // Nani warning on her portrait
  const np = fade(t, K.photo + 0.15, K.jump, 0.22);
  if (np > 0) {
    els.push(
      <div key="n1" style={{ ...text(68, '#ff3b3b', FONT.title), top: 320, opacity: np, textShadow: redGlow }}>
        ⚠️ उतारा · पूरी कहानी
      </div>,
    );
  }

  // End CTA card with dedicated slot for the user's Instagram Story Link Sticker
  if (t >= K.card) {
    const a = (d: number, len = 0.38) => interpolate(t, [K.card + d, K.card + d + len], [0, 1], clamp);
    const bounce = Math.sin(t * 7) * 6;
    els.push(
      <div key="e1" style={{ ...text(118, '#f4f4f4', FONT.title), top: 265, opacity: a(0), textShadow: redGlow }}>
        उतारा
      </div>,
      <div key="e2" style={{ ...text(42, '#ff3b3b'), top: 405, opacity: a(0.15), textShadow: redGlow }}>
        चौथा कंधा के बाद · पूरी कहानी YouTube पर (8:40)
      </div>,
      <YouTubePlayerCard key="eCard" t={t} op={a(0.25)} scale={0.72} top={475} />,
      <div key="eArrow" style={{ ...text(44, '#ffffff'), top: 968 + bounce, opacity: a(0.45), textShadow: redGlow }}>
        👇 नीचे LINK पर CLICK करो 👇
      </div>,
      <div
        key="eSlot"
        style={{
          position: 'absolute',
          left: 260,
          top: 1055,
          width: 560,
          height: 155,
          opacity: a(0.6),
          borderRadius: 24,
          border: '2px dashed rgba(255, 59, 59, 0.55)',
          background: 'radial-gradient(ellipse at center, rgba(224, 36, 46, 0.22) 0%, rgba(195, 18, 27, 0.06) 100%)',
          boxShadow: '0 0 34px rgba(255, 40, 40, 0.22)',
        }}
      />,
      <div key="eSub" style={{ ...text(36, '#cfd8e6'), top: 1260, opacity: a(0.8) }}>
        Haunted Toons | Horror Stories · @hauntedtoons.horror
      </div>,
    );
  }

  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}</AbsoluteFill>;
};

export const S5YouTubeStory: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <Flicker amount={0.05}>
        <Shot t={t} />
      </Flicker>
      <ColorFlash t={t} at={K.jump} color={RED} peak={0.62} dur={0.45} />
      <Vignette strength={0.85} />
      <Grain opacity={0.08} />
      <Overlays t={t} />
      {t < K.card ? <Captions t={t} tl={tl} hidden={[]} top={t >= K.photo ? 1355 : 1290} /> : null}
      {t < K.card ? (
        <div style={{ position: 'absolute', top: 1490, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 32, color: '#fff', opacity: 0.55, textShadow: OUTLINE }}>
          @hauntedtoons.horror
        </div>
      ) : null}
      <SoundDesign />
    </AbsoluteFill>
  );
};

