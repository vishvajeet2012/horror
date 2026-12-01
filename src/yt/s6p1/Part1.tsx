import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT } from '../../lib/fonts';
import { ChannelName, END_COL, InstaLine, SubscribeButton, ytText as text } from '../../lib/yt';
import { BLACK2, BLACK3, HIT1, JS1, JS2, JS3, K, Shot, SoundDesign, tl } from '../../s6p1/Part1';
import { ease, fade, prog, RED, redGlow, YtBand, YtHookText, YtKandhePill, YtPill, YtS6Shell } from '../s6-full/partShell';

const s = tl.seg;
const END = tl.duration;
const LOOP = 0.6;

const focusAt = (t: number): number => {
  if (t >= END - LOOP) return 1120;
  if (t < K.title) return 1120 + ease(prog(t, 0, K.title)) * 90;
  if (t < K.gali) return 960;
  if (t < K.makaan) return 1060;
  if (t < K.amma) return 1050;
  if (t < K.room) return 1240 - 360 * ease(prog(t, K.amma + 1.1, s('s6p1-amma1').end));
  if (t < K.face) return 1180;
  if (t < HIT1 + 0.05) return 980 + 20 * ease(prog(t, K.hush1, JS1));
  if (t < K.maa) return 1010;
  if (t < K.dark) return 1040;
  if (t < K.wake) return 1480;
  if (t < K.chutki) return 860;
  if (t < K.jaali) return 980;
  if (t < BLACK2) return 1060;
  if (t < BLACK2 + 0.5) return 960;
  if (t < K.ulte) return 1000;
  if (t < K.maa2) return 1240;
  if (t < K.maa2b) return 1060;
  if (t < K.papa) return 1260;
  if (t < K.slide) return 880;
  if (t < K.under) return 1280 + 40 * ease(prog(t, K.slide, K.under));
  if (t < BLACK3) return 1320;
  return 960;
};

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  const q = t < K.end ? interpolate(t, [K.title - 0.2, K.title], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : prog(t, END - LOOP, END - 0.2);
  if (q > 0) {
    const red = t < K.end ? interpolate(t, [K.murde - 0.05, K.murde + 0.12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 0;
    els.push(
      <YtHookText
        key="hk"
        opacity={q}
        redOpacity={q * red}
        redScale={1.16 - 0.16 * red}
        line1={<>अभी… आपके पैर किस तरफ़ हैं?</>}
        line2={<>दरवाज़े की तरफ़ पैर… सिर्फ़ मुर्दों के।</>}
      />,
    );
  }
  if (t >= K.title && t < K.gali) {
    const a = (d: number) =>
      interpolate(t, [K.title + d, K.title + d + 0.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
      interpolate(t, [K.gali - 0.15, K.gali], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    els.push(
      <div key="t2" style={{ ...text(180, '#f4f4f4', FONT.title), top: 240, opacity: a(0), textShadow: redGlow, transform: `scale(${1 + (1 - a(0)) * 0.12})` }}>
        चौथा कंधा
      </div>,
      <div key="t3" style={{ ...text(54, '#ff3b3b'), top: 520, opacity: a(0.12), textShadow: redGlow }}>
        PART 1
      </div>,
      <YtPill key="t4" label="🔴 रात 1/5" opacity={a(0.24)} top={610} red size={42} />,
    );
  }
  const k1 = fade(t, K.teen, s('s6p1-amma3').start + 1.6, 0.2);
  const k2 = fade(t, K.chautha - 0.15, s('s6p1-sir').start, 0.25);
  if (k1 > 0) els.push(<YtKandhePill key="k1" t={t} opacity={k1} hot={0.4} />);
  if (k2 > 0) els.push(<YtKandhePill key="k2" t={t} opacity={k2} hot={1} />);

  const rule = fade(t, K.rule, s('s6p1-raat').start + 0.7, 0.3);
  if (rule > 0) {
    els.push(
      <YtBand key="rb" top={340} h={340} opacity={rule} />,
      <div key="r1" style={{ ...text(64, '#f4f4f4', FONT.title), top: 410, opacity: rule }}>
        दरवाज़े की तरफ़ पैर मत करना।
      </div>,
      <div key="r2" style={{ ...text(72, RED, FONT.title), top: 520, opacity: rule, textShadow: redGlow }}>
        उस अर्थी को मत देखना।
      </div>,
    );
  }
  const night = fade(t, s('s6p1-raat').start + 0.8, s('s6p1-raat').end, 0.3);
  if (night > 0) els.push(<YtPill key="n" label="🔴 रात 1/5" opacity={night * 0.9} top={46} red size={36} />);

  if (t >= K.end) {
    const out = 1 - prog(t, END - LOOP - 0.4, END - LOOP);
    const a = (d: number, len = 0.4) =>
      interpolate(t, [K.end + d, K.end + d + len], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) * out;
    els.push(
      <div key="e0" style={{ ...text(62, '#f4f4f4', FONT.title), ...END_COL, top: 140, opacity: a(0.1) }}>
        आपके पैर अभी किस तरफ़ हैं?
      </div>,
      <div key="e3" style={{ position: 'absolute', top: 250, ...END_COL, display: 'flex', justifyContent: 'center', opacity: a(0.9) }}>
        <YtPill label="🔴 रात 1/5" opacity={1} top={0} red size={38} />
      </div>,
      <div key="nx" style={{ position: 'absolute', top: 360, ...END_COL, opacity: a(1.3) }}>
        <div style={{ ...text(82, RED, FONT.title), position: 'relative', left: 0, width: END_COL.width, textShadow: redGlow }}>PART 2 में…</div>
        <div style={{ ...text(60, '#f4f4f4', FONT.title), position: 'relative', left: 0, width: END_COL.width, marginTop: 8 }}>वो अर्थी किसे लेने आई है?</div>
      </div>,
      <ChannelName key="ch" top={600} opacity={a(1.9)} />,
      <SubscribeButton key="sb" t={t} top={720} opacity={a(2.2)} />,
      <InstaLine key="in" top={870} opacity={a(2.6)} />,
    );
  }
  return <>{els}</>;
};

export const YtS6Part1: React.FC<{ silent?: boolean }> = ({ silent = false }) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const hit1 = t >= HIT1 && t < HIT1 + 0.3;
  const hit2 = t >= JS2 - 0.05 && t < BLACK2;
  const hit3 = t >= JS3 && t < BLACK3;
  const turning = t >= K.turn0 && t < JS2;
  const shake = t >= K.hush1 && t < HIT1 ? 0.6 : hit2 ? 34 : hit3 ? 30 : hit1 ? 22 : turning ? 3.5 : 2.5;
  const showCaptions =
    ((t < K.end && t >= K.gali - 0.05) || t < K.title) &&
    !(t >= JS2 && t < BLACK2 + 0.5) &&
    !(t >= JS3 && t < K.end);

  return (
    <YtS6Shell
      t={t}
      tl={tl}
      focus={focusAt(t)}
      shake={shake}
      shot={<Shot t={t} />}
      overlays={<Overlays t={t} />}
      flashes={[
        { at: K.murde, color: '#ff2020', peak: 0.2, dur: 0.3 },
        { at: HIT1, color: '#eef3ff', peak: 0.3, dur: 0.15 },
        { at: JS2, color: '#ff2020', peak: 0.45, dur: 0.2 },
        { at: JS3, color: '#eef3ff', peak: 0.45, dur: 0.18 },
      ]}
      showCaptions={showCaptions}
      hidden={['s6p1-hook1', 's6p1-hook2']}
      endCard={t >= K.end && t < END - LOOP}
      sound={<SoundDesign />}
      silent={silent}
    />
  );
};

