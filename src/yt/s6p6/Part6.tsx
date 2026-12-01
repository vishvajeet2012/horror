import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT } from '../../lib/fonts';
import { ChannelName, END_COL, InstaLine, SubscribeButton, ytText as text } from '../../lib/yt';
import { grade, K, Shot, SoundDesign, tl } from '../../s6p6/Part6';
import { ease, fade, prog, RED, redGlow, YtHookText, YtPill, YtS6Shell } from '../s6-full/partShell';

const s = tl.seg;
const w = tl.word;
const END = tl.duration;
const LOOP = 0.6;
const clamp = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };

const focusAt = (t: number): number => {
  if (t >= END - LOOP) return 1080;
  if (t < s('s6p6-hook').start - 0.1) return 1120;
  if (t < K.title) return 1120;
  if (t < K.daav) return 960;
  if (t < K.yaad) return 1280;
  if (t < K.mera) return 960;
  if (t < K.mera + (s('s6p6-mera').end - K.mera) * 0.42) return 940;
  if (t < K.hosh) return 920;
  if (t < K.bhaap) return 1080;
  if (t < K.chutki) return 1140;
  if (t < K.replay) return 1040;
  if (t < K.quiet) return 1060;
  if (t < K.twistOff) return 960;
  if (t < K.prep1) return 1000;
  if (t < K.nahi) return 1160;
  if (t < K.haath) return 1120;
  if (t < K.lies) return 960;
  if (t < K.feet) return 1120;
  if (t < K.pair) return 1120;
  if (t < K.prep2) return 1120;
  if (t < K.kyun) return 960;
  if (t < K.lift) return 1040;
  if (t < K.behind) return 1020;
  if (t < K.ginti) return 1160;
  if (t < K.shut) return 980;
  if (t < K.bas) return 960;
  if (t < K.bhaari) return 1160;
  if (t < K.reg) return 1340;
  if (t < K.pour) return 1020;
  if (t < K.turn) return 1140;
  if (t < K.subah) return 1220;
  if (t < K.hukum) return 1060 + 200 * ease(prog(t, K.subah, K.subah + 1.6));
  if (t < K.js4) return 1360;
  if (t < K.end) return 1520;
  return 960;
};

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  const hk = t < K.end ? interpolate(t, [K.title - 0.25, K.title], [1, 0], clamp) : prog(t, END - LOOP, END - 0.15);
  const recap = fade(t, 0.05, s('s6p6-recap').end + 0.15, 0.25);
  if (hk > 0.01) {
    const pop = w('s6p6-hook', 'दोगे');
    const red = t < K.end ? interpolate(t, [pop - 0.05, pop + 0.12], [0, 1], clamp) : 0;
    els.push(
      <YtHookText
        key="hk"
        opacity={hk}
        redOpacity={red}
        redScale={1.14 - 0.14 * red}
        recap={recap}
        headphone={false}
        line1={<>आज रात… आपका कोई अपना जाना चाहे…</>}
        line2={<>तो आप जाने दोगे?</>}
      />,
    );
  } else if (recap > 0) {
    els.push(<YtPill key="rc" label="पिछले भाग में…" opacity={recap} top={46} size={34} />);
  }

  if (t >= K.title && t < K.daav) {
    const a = (d: number) => interpolate(t, [K.title + d, K.title + d + 0.22], [0, 1], clamp) * interpolate(t, [K.daav - 0.18, K.daav], [1, 0], clamp);
    els.push(
      <div key="t1" style={{ ...text(170, '#f4f4f4', FONT.title), top: 200, opacity: a(0), textShadow: redGlow }}>चौथा कंधा</div>,
      <div key="t2" style={{ ...text(52, '#ff3b3b'), top: 460, opacity: a(0.12), textShadow: redGlow }}>PART 6</div>,
      <YtPill key="t3" label="🔴 रात 5/5 · कंधे 3/4" opacity={a(0.24)} top={550} red size={40} />,
      <YtPill key="t4" label="भोर से पहले" opacity={a(0.36)} top={640} size={36} />,
    );
  }

  const stake = fade(t, K.daav + 0.2, K.yaad, 0.2);
  if (stake > 0) els.push(<YtPill key="k34" label="कंधे 3/4" opacity={stake} top={46} />);

  if (t >= K.twist && t < K.twistOff) {
    const tw = fade(t, K.twist, K.twistOff, 0.2);
    els.push(
      <div key="tw" style={{ ...text(80, '#f4f4f4', FONT.title), top: 380, opacity: tw }}>पापा को जाने से रोकने वाला</div>,
      <div key="tw2" style={{ ...text(94, RED, FONT.title), top: 530, opacity: tw, textShadow: redGlow }}>मैं था।</div>,
    );
  }

  const up = fade(t, K.lift + 0.35, K.bas, 0.25);
  const dipped = t >= K.js3 + 0.15 && t < K.hold + 0.35;
  if (up > 0) els.push(<YtPill key="k44" label={dipped ? 'कंधे 3/4' : 'कंधे 4/4'} opacity={up} top={46} red={!dipped} />);
  if (t >= K.ginti && t < K.bas) {
    const n = t < w('s6p6-ginti', 'दो') ? 'एक' : t < w('s6p6-ginti', 'तीन') ? 'दो' : t < K.char ? 'तीन' : 'चार';
    els.push(<YtPill key="cnt" label={n} opacity={0.95} top={126} size={50} />);
  }

  if (t >= K.end && t < END - LOOP) {
    const out = 1 - prog(t, END - LOOP - 0.35, END - LOOP);
    const a = (d: number) => interpolate(t, [K.end + d, K.end + d + 0.28], [0, 1], clamp) * out;
    els.push(
      <div key="e1" style={{ ...text(54, '#f4f4f4', FONT.title), ...END_COL, top: 140, opacity: a(0) }}>— समाप्त —</div>,
      <div key="e2" style={{ ...text(74, RED, FONT.title), ...END_COL, top: 260, opacity: a(0.25), textShadow: redGlow }}>अगली कहानी… बरसी</div>,
      <div key="e3" style={{ ...text(38, '#f4f4f4'), ...END_COL, top: 380, opacity: a(0.4) }}>जवाब मत देना · Chapter 2</div>,
      <ChannelName key="ch" top={520} opacity={a(0.5)} />,
      <SubscribeButton key="sb" t={t} top={650} opacity={a(0.6)} />,
      <InstaLine key="in" top={800} opacity={a(0.7)} />,
    );
  }
  return <>{els}</>;
};

export const YtS6Part6: React.FC<{ silent?: boolean }> = ({ silent = false }) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const jolt =
    (t >= K.js1 && t < K.js1 + 0.32) ||
    (t >= K.js2 && t < K.js2 + 0.32) ||
    (t >= K.js3 && t < K.js3 + 0.32) ||
    (t >= K.js4 && t < K.js4 + 0.22);
  const shake = jolt ? (t >= K.js4 ? 10 : 22) : 2.2;
  const showCaptions = t < K.end && !(t >= K.title && t < K.daav) && !(t >= K.twist && t < K.twistOff);

  return (
    <YtS6Shell
      t={t}
      tl={tl}
      focus={focusAt(t)}
      shake={shake}
      flicker={0.035}
      grade={grade(t)}
      shot={<Shot t={t} />}
      overlays={<Overlays t={t} />}
      flashes={[
        { at: K.js1, color: '#ff2a1a', peak: 0.4, dur: 0.2 },
        { at: K.js2, color: '#ff4a18', peak: 0.45, dur: 0.25 },
        { at: K.js3, color: '#f4f6ff', peak: 0.4, dur: 0.2 },
        { at: K.js4, color: '#f4f6ff', peak: 0.3, dur: 0.12 },
        { at: K.mera, color: '#f4efe6', peak: 0.22, dur: 0.1 },
        { at: K.mera + (s('s6p6-mera').end - K.mera) * 0.42, color: '#f4efe6', peak: 0.2, dur: 0.1 },
        { at: K.hosh, color: '#f4efe6', peak: 0.2, dur: 0.1 },
      ]}
      showCaptions={showCaptions}
      hidden={['s6p6-hook', 's6p6-twist']}
      endCard={t >= K.end && t < END - LOOP}
      sound={<SoundDesign />}
      silent={silent}
    />
  );
};

