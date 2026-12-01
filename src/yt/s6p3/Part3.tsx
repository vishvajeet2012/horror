import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT } from '../../lib/fonts';
import { ChannelName, END_COL, InstaLine, SubscribeButton, ytText as text } from '../../lib/yt';
import { grade, JS1, JS2, JS3, K, Shot, SoundDesign, tl, TUMBLE, UPRIGHT } from '../../s6p3/Part3';
import { fade, prog, RED, redGlow, YtHookText, YtKandhePill, YtPill, YtS6Shell } from '../s6-full/partShell';

const s = tl.seg;
const END = tl.duration;
const LOOP = 0.6;
const clamp = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };

const focusAt = (t: number): number => {
  if (t >= END - LOOP) return 1250;
  if (t < K.title) return 1250;
  if (t < K.dawn) return 960;
  if (t < K.insert) return 940;
  if (t < K.insertEnd) return 1120;
  if (t < K.maa) return 960;
  if (t < K.crows) return 1120;
  if (t < K.papa) return 940;
  if (t < K.eye) return 860;
  if (t < K.shoulder) return 960;
  if (t < K.ghat) return 860;
  if (t < K.pyre) return 1080;
  if (t < K.babu) return 960;
  if (t < K.register) return 1040;
  if (t < K.verdict) return 1020;
  if (t < K.lampOut + 1.0) return 1040;
  if (t < K.bolt) return 960;
  if (t < K.phone) return 900;
  if (t < K.sleep) return 1200;
  if (t < K.slump) return 1260;
  if (t < K.feet) return 1180;
  if (t < K.shut) return 1180;
  if (t < K.open) return 960;
  if (t < K.maaK) return 1340 - 200 * prog(t, JS2, K.maaK);
  if (t < K.latch) return 1040;
  if (t < K.lift) return 820;
  if (t < K.pov) return 960;
  if (t < K.cheek) return 960;
  if (t < K.count) return 940;
  if (t < K.turnHead) return 960;
  if (t < K.mod) return 960;
  if (t < TUMBLE) return 920;
  if (t < TUMBLE + 0.5) return 960;
  if (t < K.end) return 1240;
  return 960;
};

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  const q = t < K.end ? interpolate(t, [K.title - 0.2, K.title], [1, 0], clamp) : prog(t, END - LOOP, END - 0.2);
  if (q > 0) {
    const red = t < K.end ? interpolate(t, [K.pop - 0.05, K.pop + 0.12], [0, 1], clamp) : 0;
    els.push(
      <YtHookText
        key="hk"
        opacity={q}
        redOpacity={q * red}
        redScale={1.16 - 0.16 * red}
        line1={<>आज रात… पैर चादर के अंदर रखना</>}
        line2={<>पैर दरवाज़े की तरफ़ हों… तो वो खींच लेते हैं।</>}
      />,
    );
  }
  if (t >= K.title && t < K.dawn) {
    const a = (d: number) => interpolate(t, [K.title + d, K.title + d + 0.2], [0, 1], clamp) * interpolate(t, [K.dawn - 0.15, K.dawn], [1, 0], clamp);
    els.push(
      <div key="t2" style={{ ...text(180, '#f4f4f4', FONT.title), top: 220, opacity: a(0), textShadow: redGlow }}>चौथा कंधा</div>,
      <div key="t3" style={{ ...text(54, '#ff3b3b'), top: 490, opacity: a(0.12), textShadow: redGlow }}>PART 3</div>,
      <YtPill key="t4" label="🔴 रात 3/5" opacity={a(0.24)} top={580} red size={42} />,
      <YtKandhePill key="t5" t={t} n={3} opacity={a(0.36)} hot={0.6} top={680} size={42} />,
    );
  }

  const k1 = fade(t, K.insert, K.insertEnd, 0.2);
  if (k1 > 0) els.push(<YtKandhePill key="k1" t={t} n={3} opacity={k1} hot={1} />);
  const k2 = fade(t, s('s6p3-babu1').start + 0.3, s('s6p3-babu1').end + 0.8, 0.25);
  if (k2 > 0) els.push(<YtKandhePill key="k2" t={t} n={3} opacity={k2 * 0.95} hot={0.8} size={38} />);
  const n1 = fade(t, K.phone + 0.1, s('s6p3-neend').end, 0.3);
  if (n1 > 0) els.push(<YtPill key="n1" label="🔴 रात 3/5" opacity={n1 * 0.9} top={46} red size={36} />);
  const k3 = fade(t, K.pov + 0.2, K.cheek, 0.25);
  if (k3 > 0) els.push(<YtKandhePill key="k3" t={t} n={3} opacity={k3 * 0.9} hot={0.7} />);

  if (t >= K.ek - 0.1 && t < K.mod) {
    const n = t >= K.dip + 0.6 ? 4 : t >= K.teen ? 3 : t >= K.doo ? 2 : 1;
    const op = interpolate(t, [K.ek - 0.1, K.ek + 0.1], [0, 1], clamp) * (1 - prog(t, K.mod - 0.3, K.mod));
    const pop = n === 4 ? 1 + 0.22 * (1 - prog(t, K.dip + 0.6, K.dip + 0.95)) : 1;
    els.push(
      <div key="k4" style={{ position: 'absolute', inset: 0, transform: `scale(${pop})`, transformOrigin: '960px 72px' }}>
        <YtKandhePill t={t} n={n} opacity={op} hot={n === 3 ? 1 : 0.5} size={n === 4 ? 48 : 42} />
      </div>,
    );
  }
  const k5 = fade(t, JS3 + 0.05, s('s6p3-bhaaga').end, 0.15);
  if (k5 > 0) els.push(<YtKandhePill key="k5" t={t} n={3} opacity={k5} hot={1} />);

  if (t >= K.end) {
    const out = 1 - prog(t, END - LOOP - 0.4, END - LOOP);
    const a = (d: number, len = 0.4) => interpolate(t, [K.end + d, K.end + d + len], [0, 1], clamp) * out;
    els.push(
      <div key="e0" style={{ ...text(54, RED, FONT.title), ...END_COL, top: 130, opacity: a(0.1), textShadow: redGlow }}>
        अगर अर्थी पर मैं था… तो भागने वाला कौन था?
      </div>,
      <div key="e3" style={{ position: 'absolute', top: 265, ...END_COL, display: 'flex', justifyContent: 'center', opacity: a(0.9) }}>
        <YtPill label="🔴 रात 3/5" opacity={1} top={0} red size={38} />
      </div>,
      <div key="nx" style={{ position: 'absolute', top: 370, ...END_COL, opacity: a(1.3) }}>
        <div style={{ ...text(82, RED, FONT.title), position: 'relative', left: 0, width: END_COL.width, textShadow: redGlow }}>PART 4 में…</div>
        <div style={{ ...text(58, '#f4f4f4', FONT.title), position: 'relative', left: 0, width: END_COL.width, marginTop: 8 }}>कुंडी अंदर से किसने खोली?</div>
      </div>,
      <ChannelName key="ch" top={600} opacity={a(1.9)} />,
      <SubscribeButton key="sb" t={t} top={720} opacity={a(2.2)} />,
      <InstaLine key="in" top={870} opacity={a(2.6)} />,
    );
  }
  return <>{els}</>;
};

export const YtS6Part3: React.FC<{ silent?: boolean }> = ({ silent = false }) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const inW = (a: number, b: number) => t >= a && t < b;
  const quiet = inW(K.pyre, JS1 - 0.04) || inW(K.thin, K.dip) || inW(K.open, JS2);
  const shake = quiet ? 0.6
    : inW(JS1 - 0.04, JS1 + 0.35) ? 26
      : inW(JS2, JS2 + 0.35) ? 30
        : inW(JS3, TUMBLE + 0.3) ? 34
          : inW(K.mod, JS3) ? 8
            : inW(JS2 + 0.35, K.maaK) ? 4
              : inW(K.pov, JS3) ? 3
                : 2.5;
  const capsOff =
    inW(K.title, K.dawn) ||
    inW(JS1 - 0.1, JS1 + 0.6) ||
    inW(JS2 - 0.05, JS2 + 0.5) ||
    inW(JS3 - 0.1, UPRIGHT) ||
    t >= K.end;

  return (
    <YtS6Shell
      t={t}
      tl={tl}
      focus={focusAt(t)}
      shake={shake}
      grade={grade(t)}
      shot={<Shot t={t} />}
      overlays={<Overlays t={t} />}
      flashes={[
        { at: K.pop, color: '#ff2020', peak: 0.2, dur: 0.3 },
        { at: JS1, color: '#ffd0a0', peak: 0.45, dur: 0.2 },
        { at: JS2, color: '#eef3ff', peak: 0.35, dur: 0.2 },
        { at: JS3, color: '#ff2020', peak: 0.45, dur: 0.2 },
      ]}
      showCaptions={!capsOff}
      hidden={['s6p3-hook2']}
      endCard={t >= K.end && t < END - LOOP}
      sound={<SoundDesign />}
      silent={silent}
    />
  );
};

