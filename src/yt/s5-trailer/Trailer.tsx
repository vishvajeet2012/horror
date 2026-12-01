// YouTube (16:9) cut of the Story 5 "उतारा" trailer (src/ig/S5Trailer.tsx): the same shots, timing and sound, the
// 1080x1920 stage shown through Landscape, the text re-laid for 16:9, and an end card with the channel, Subscribe
// and Instagram. song = false is the Instagram trailer's clean mix (no film song, so no Content ID claim); song = true
// keeps the film song exactly as in the Instagram trailer.
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { Camera, clamp, ColorFlash, Flicker, Glitch, Grain, Vignette } from '../../lib/effects';
import { FONT } from '../../lib/fonts';
import { RED } from '../../lib/ut';
import { ChannelName, END_COL, InstaLine, Landscape, OUTLINE, SubscribeButton, YtBrand, YtCaptions, ytText as text } from '../../lib/yt';
import { FLASHES, K, Shot, SoundDesign, tl } from '../../ig/S5Trailer';

const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const fade = (t: number, a: number, b: number, f = 0.25) => interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);
const redGlow = `0 0 24px rgba(255,40,40,0.6), ${OUTLINE}`;

// Stage-y to centre in 16:9: the phone call and the bus faces sit a little high, the bus stand higher still.
const focusAt = (t: number) => (t < K.ring ? 960 : t < K.stand ? 900 : t < K.bus ? 820 : t < K.hwy ? 940 : t < K.tree ? 1000 : 940);

// The reel's clock badge, top-centre.
const Clock: React.FC<{ label: string; opacity: number }> = ({ label, opacity }) => (
  <div style={{ position: 'absolute', top: 36, width: 1920, display: 'flex', justifyContent: 'center', opacity }}>
    <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 40, color: '#fff', padding: '6px 28px', borderRadius: 14, background: 'rgba(5,7,12,0.6)', textShadow: OUTLINE, letterSpacing: 1 }}>🕓 {label}</div>
  </div>
);

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  const rule = fade(t, K.flash + 0.05, K.ring, 0.12);
  const pop = `scale(${1.15 - prog(t, K.flash, K.flash + 0.25) * 0.15})`;
  if (rule > 0) els.push(
    <div key="r1" style={{ ...text(84, '#f4f4f4', FONT.title), fontWeight: 400, top: 300, opacity: rule, transform: pop }}>रात को इस पीपल के पास</div>,
    <div key="r2" style={{ ...text(130, RED, FONT.title), fontWeight: 400, top: 410, opacity: rule, textShadow: redGlow, transform: pop }}>मत रुकना।</div>,
  );
  const clocks: [string, number, number][] = [['शाम 4:10', K.ring, K.stand], ['रात 9:30', K.stand, K.bus], ['रात 11:38', K.bus, K.brake]];
  for (const [label, a, b] of clocks) { const o = fade(t, a, b, 0.2); if (o > 0) els.push(<Clock key={label} label={label} opacity={o} />); }
  const echo = fade(t, K.bell + 0.1, K.kick, 0.2);
  if (echo > 0) els.push(<div key="ec" style={{ ...text(100, RED, FONT.title), fontWeight: 400, top: 380, opacity: echo, textShadow: redGlow }}>…सब इंतज़ार कर रहे थे।</div>);
  if (t >= K.end) {
    // The left column only: YouTube's end-screen elements go on the right.
    const a = (d: number, len = 0.4) => interpolate(t, [K.end + d, K.end + d + len], [0, 1], clamp);
    els.push(
      <div key="e0" style={{ ...text(42, '#cfd8e6'), ...END_COL, top: 105, opacity: a(0.1), letterSpacing: 2 }}>HauntedToons की</div>,
      <div key="e1" style={{ ...text(140, '#f4f4f4', FONT.title), ...END_COL, fontWeight: 400, top: 150, opacity: a(0.3), transform: `scale(${1 + (1 - a(0.3)) * 0.15})` }}>अगली कहानी</div>,
      <div key="e2" style={{ ...text(54, '#ff3b3b'), ...END_COL, top: 350, opacity: a(0.7), textShadow: redGlow, letterSpacing: 2 }}>जल्द आ रही है…</div>,
      <ChannelName key="ch" top={450} opacity={a(1.1)} />,
      <SubscribeButton key="sub" t={t} top={555} opacity={a(1.4)} />,
      <div key="e3" style={{ ...text(46, '#EBD3A4'), ...END_COL, top: 690, opacity: a(1.9) }}>पूरी कहानी चाहिए? कमेंट करो: RELEASE 🔔</div>,
      <InstaLine key="ig" top={790} opacity={a(2.3)} />,
    );
  }
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<YtBrand /></AbsoluteFill>;
};

export const YtS5Trailer: React.FC<{ song?: boolean }> = ({ song = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const jolt = (t >= K.flash && t < K.flash + 0.3) || FLASHES.some((f) => t >= f && t < f + 0.3);
  const shake = jolt ? 26 : t >= K.brake && t < K.brake + 0.45 ? 18 : t >= K.tree && t < K.kick ? 3 : 2.5;
  const glitch = interpolate(t, [K.wait, K.wait + 0.06, K.wait + 0.35], [0, 0.6, 0], clamp);
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <Landscape focus={focusAt(t)}>
        <Flicker amount={0.04}>
          <Camera progress={0} zoom={[1.03, 1.03]} shake={shake}>
            <Glitch intensity={glitch}>
              <AbsoluteFill>
                <svg width={1080} height={1920} viewBox="0 0 1080 1920"><Shot t={t} /></svg>
              </AbsoluteFill>
            </Glitch>
          </Camera>
        </Flicker>
      </Landscape>
      <ColorFlash t={t} at={K.flash} color="#dce8ff" peak={0.55} dur={0.3} />
      {FLASHES.map((f) => <ColorFlash key={f} t={t} at={f} color="#dce8ff" peak={0.25} dur={0.15} />)}
      <Vignette strength={0.85} />
      <Grain opacity={0.08} />
      <Overlays t={t} />
      {t >= K.ring && t < K.end ? <YtCaptions t={t} tl={tl} hidden={[]} /> : null}
      <SoundDesign song={song} />
    </AbsoluteFill>
  );
};
