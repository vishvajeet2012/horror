import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { GROUND, scaleAt } from '../../lib/ck-t';
import { FONT } from '../../lib/fonts';
import { ChannelName, END_COL, InstaLine, SubscribeButton, ytText as text } from '../../lib/yt';
import { BLACK2, BLACK3, JS1, JS2, JS3, K, Shot, SoundDesign, STOP, tl } from '../../s6p2/Part2';
import { ease, fade, prog, RED, redGlow, YtHookText, YtKandhePill, YtPill, YtS6Shell } from '../s6-full/partShell';

const s = tl.seg;
const END = tl.duration;
const LOOP = 0.6;
const clamp = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };
const flick = (t: number) => (Math.sin(t * 26) > 0.25 ? 1 : 0);

const focusAt = (t: number): number => {
  if (t >= END - LOOP) return 1320;
  if (t < K.recapEnd) return 1320;
  if (t < K.title) return 1020;
  if (t < K.khatra) return 960;
  if (t < K.bhor) return 1240;
  if (t < K.dekha) return 1120;
  if (t < K.papa) return 1230;
  if (t < K.nod) return 940;
  if (t < K.maa) return 1380;
  if (t < K.shaam) return 880;
  if (t < K.qataar) return 1020;
  if (t < JS1 - 0.05) return 1040 + 160 * ease(prog(t, K.qataar, JS1 - 0.25));
  if (t < K.raat) return 1200;
  if (t < K.pov) return 1220;
  if (t < K.blink + 0.4) return 1080;
  if (t < K.open) return 960;
  if (t < K.gone) return 1080;
  if (t < K.lane) {
    const q = ease(prog(t, K.jagah - 0.3, K.jagah + 0.6));
    return 1020 + 60 * q;
  }
  if (t < K.ro) {
    const d = 0.9 - ease(prog(t, K.lane, K.ro)) * 0.38;
    return GROUND(d) - 230 * scaleAt(d);
  }
  if (t < K.pull) return 1060;
  if (t < BLACK2) return 980;
  if (t < STOP) return 960;
  if (t < K.home) return 1060;
  if (t < K.sit) return 900;
  return 960;
};

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  const recap = t >= K.end ? prog(t, END - LOOP, END - 0.2) : t < K.recapEnd - 0.2 ? 1 : fade(t, -1, K.recapEnd, 0.2);
  const q = t < K.end ? interpolate(t, [K.title - 0.2, K.title], [1, 0], clamp) : prog(t, END - LOOP, END - 0.2);
  if (q > 0) {
    const red = t < K.end ? interpolate(t, [K.pop - 0.05, K.pop + 0.12], [0, 1], clamp) : 0;
    els.push(
      <YtHookText
        key="hk"
        opacity={q}
        redOpacity={q * red}
        redScale={1.16 - 0.16 * red}
        recap={recap}
        line1={<>आज रात आँख खुले… तो गिन लेना</>}
        line2={<>सब अपने बिस्तर पर हैं?</>}
      />,
    );
  } else if (recap > 0) {
    els.push(<YtPill key="rc" label="पिछले भाग में…" opacity={recap} top={46} size={34} />);
  }

  if (t >= K.title && t < K.khatra) {
    const a = (d: number) => interpolate(t, [K.title + d, K.title + d + 0.2], [0, 1], clamp) * interpolate(t, [K.khatra - 0.15, K.khatra], [1, 0], clamp);
    els.push(
      <div key="t2" style={{ ...text(180, '#f4f4f4', FONT.title), top: 220, opacity: a(0), textShadow: redGlow }}>चौथा कंधा</div>,
      <div key="t3" style={{ ...text(54, '#ff3b3b'), top: 490, opacity: a(0.12), textShadow: redGlow }}>PART 2</div>,
      <YtPill key="t4" label="🔴 रात 2/5" opacity={a(0.24)} top={580} red size={42} />,
      <YtKandhePill key="t5" t={t} opacity={a(0.36)} hot={0.6} top={680} size={42} />,
    );
  }

  const n1 = fade(t, K.raatDo, K.bhor, 0.25);
  if (n1 > 0) els.push(<YtPill key="n1" label="🔴 रात 2/5" opacity={n1 * 0.9} top={46} red size={36} />);
  const n2 = fade(t, K.raat + 0.3, s('s6p2-raat').end, 0.3);
  if (n2 > 0) els.push(<YtPill key="n2" label="🔴 रात 2/5" opacity={n2 * 0.9} top={46} red size={36} />);

  const k1 = fade(t, K.chauthe - 0.1, K.ro, 0.25);
  if (k1 > 0) els.push(<YtKandhePill key="k1" t={t} opacity={k1} hot={1} four={t > K.chutki - 0.2 ? flick(t) : 0} />);
  const k2 = fade(t, STOP + 0.15, K.run + 0.6, 0.25);
  if (k2 > 0) els.push(<YtKandhePill key="k2" t={t} opacity={k2} hot={0.5} />);
  const k3 = fade(t, K.land - 0.05, JS3 + 0.1, 0.15);
  if (k3 > 0) els.push(<YtKandhePill key="k3" t={t} opacity={k3} hot={1} ask size={44 + (1 - prog(t, K.land - 0.05, K.land + 0.25)) * 12} />);

  if (t >= K.end) {
    const out = 1 - prog(t, END - LOOP - 0.4, END - LOOP);
    const a = (d: number, len = 0.4) => interpolate(t, [K.end + d, K.end + d + len], [0, 1], clamp) * out;
    els.push(
      <div key="e0" style={{ ...text(56, RED, FONT.title), ...END_COL, top: 140, opacity: a(0.1), textShadow: redGlow }}>
        वो बाँस मेरे ही कंधे पर क्यों रुका?
      </div>,
      <div key="e3" style={{ position: 'absolute', top: 260, ...END_COL, display: 'flex', justifyContent: 'center', opacity: a(0.9) }}>
        <YtPill label="🔴 रात 2/5" opacity={1} top={0} red size={38} />
      </div>,
      <div key="nx" style={{ position: 'absolute', top: 370, ...END_COL, opacity: a(1.3) }}>
        <div style={{ ...text(82, RED, FONT.title), position: 'relative', left: 0, width: END_COL.width, textShadow: redGlow }}>PART 3 में…</div>
        <div style={{ ...text(58, '#f4f4f4', FONT.title), position: 'relative', left: 0, width: END_COL.width, marginTop: 8 }}>मुर्दों के रजिस्टर में किसका नाम?</div>
      </div>,
      <ChannelName key="ch" top={600} opacity={a(1.9)} />,
      <SubscribeButton key="sb" t={t} top={720} opacity={a(2.2)} />,
      <InstaLine key="in" top={870} opacity={a(2.6)} />,
    );
  }
  return <>{els}</>;
};

export const YtS6Part2: React.FC<{ silent?: boolean }> = ({ silent = false }) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const inW = (a: number, b: number) => t >= a && t < b;
  const quiet = inW(K.qataar, JS1 - 0.1) || inW(K.drag, JS2 - 0.05);
  const shake = quiet ? 0.6
    : inW(JS2 - 0.05, BLACK2) ? 34
      : inW(JS3, BLACK3) ? 30
        : inW(JS1 - 0.05, JS1 + 0.35) ? 26
          : inW(K.bang, K.bang + 0.3) ? 22
            : inW(K.drop, K.drop + 0.25) ? 12
              : inW(K.lane, K.ro) || inW(K.run, K.home) ? 12
                : inW(K.land, K.land + 0.2) ? 8
                  : inW(K.pull, K.drag) ? 5
                    : 2.5;
  const capsOff = inW(K.title, K.khatra) || inW(JS1 - 0.1, JS1 + 0.6) || inW(JS2 - 0.05, STOP) || t >= K.end;

  return (
    <YtS6Shell
      t={t}
      tl={tl}
      focus={focusAt(t)}
      shake={shake}
      shot={<Shot t={t} />}
      overlays={<Overlays t={t} />}
      flashes={[
        { at: K.pop, color: '#ff2020', peak: 0.2, dur: 0.3 },
        { at: JS1, color: '#eef3ff', peak: 0.4, dur: 0.2 },
        { at: JS2, color: '#ff2020', peak: 0.45, dur: 0.2 },
        { at: JS3, color: '#eef3ff', peak: 0.45, dur: 0.18 },
      ]}
      showCaptions={!capsOff}
      hidden={['s6p2-hook2']}
      endCard={t >= K.end && t < END - LOOP}
      sound={<SoundDesign />}
      silent={silent}
    />
  );
};

