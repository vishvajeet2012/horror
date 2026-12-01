import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT } from '../../lib/fonts';
import { ChannelName, END_COL, InstaLine, SubscribeButton, ytText as text } from '../../lib/yt';
import { DROP, grade, JS1, JS2, JS3, K, Shot, SoundDesign, tl } from '../../s6p4/Part4';
import { fade, prog, RED, redGlow, YtBand, YtHookText, YtKandhePill, YtPill, YtS6Shell } from '../s6-full/partShell';

const s = tl.seg;
const END = tl.duration;
const LOOP = 0.6;
const clamp = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };
const ASHFALL = JS2 - 1.5;

const focusAt = (t: number): number => {
  if (t >= END - LOOP) return 960;
  if (t < K.hookCut) return 960;
  if (t < K.title) return 960;
  if (t < K.dawn) return 960;
  if (t < K.insert) return 1180;
  if (t < K.insertEnd) return 1120;
  if (t < K.foot) return 1080;
  if (t < K.ir) return 880;
  if (t < K.back) return 980;
  if (t < K.lens) return 880;
  if (t < K.black) return 1000;
  if (t < JS1) return 960;
  if (t < K.finger) return 1040;
  if (t < K.go) return 880;
  if (t < K.night) return 1040;
  if (t < K.climb) return 1060;
  if (t < K.roof) return 860;
  if (t < ASHFALL) return 940;
  if (t < JS2) return 760;
  if (t < K.lane) return 880;
  if (t < K.ledge) return 1120;
  if (t < K.down) return 880;
  if (t < K.room) return 940;
  if (t < K.torch) return 1060;
  if (t < K.quilt) return 1160;
  if (t < DROP) return 1160;
  if (t < K.pick) return 960;
  if (t < K.up) return 1280;
  if (t < K.amma) return 860;
  if (t < K.niyam) return 960 - 200 * prog(t, K.amma, K.niyam);
  if (t < K.eyes) return 1020;
  if (t < K.ammaBack) return 1120;
  if (t >= K.doorLook && t < K.doorLook + 0.55) return 980;
  if (t < K.hush) return 1020;
  if (t < s('s6p4-jawab').start) return 980;
  if (t < K.hide) return 1040;
  if (t < K.maa) return 1140;
  if (t < K.end) return 1080;
  return 960;
};

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  const q = t < K.end ? interpolate(t, [K.title - 0.2, K.title], [1, 0], clamp) : prog(t, END - LOOP, END - 0.2);
  if (q > 0) {
    const red = t < K.end ? interpolate(t, [K.pop - 0.05, K.pop + 0.12], [0, 1], clamp) : 0;
    const tag = t < K.end ? interpolate(t, [K.hookCut - 0.2, K.hookCut], [1, 0], clamp) : 1;
    els.push(
      <YtHookText
        key="hk"
        opacity={q}
        redOpacity={q * red}
        redScale={1.16 - 0.16 * red}
        recap={tag}
        line1={<>आज रात… फ़ोन का कैमरा चालू करके सोना</>}
        line2={<>सुबह देखना… रात को कौन उठा।</>}
      />,
    );
  }
  if (t >= K.title && t < K.dawn) {
    const a = (d: number) => interpolate(t, [K.title + d, K.title + d + 0.2], [0, 1], clamp) * interpolate(t, [K.dawn - 0.15, K.dawn], [1, 0], clamp);
    els.push(
      <div key="t2" style={{ ...text(180, '#f4f4f4', FONT.title), top: 220, opacity: a(0), textShadow: redGlow }}>चौथा कंधा</div>,
      <div key="t3" style={{ ...text(54, '#ff3b3b'), top: 490, opacity: a(0.12), textShadow: redGlow }}>PART 4</div>,
      <YtPill key="t4" label="🔴 रात 4/5" opacity={a(0.24)} top={580} red size={42} />,
      <YtKandhePill key="t5" t={t} n={3} opacity={a(0.36)} hot={0.6} top={680} size={42} />,
    );
  }

  const k1 = fade(t, K.insert, K.insertEnd, 0.2);
  if (k1 > 0) els.push(<YtKandhePill key="k1" t={t} n={3} opacity={k1} hot={1} />);

  if (t >= s('s6p4-paanch').start + 0.3 && t < K.go) {
    const n = Math.min(4, 1 + Math.floor(4 * prog(t, s('s6p4-paanch').start + 0.3, s('s6p4-paanch').end - 0.5)));
    els.push(<YtPill key="f1" label={`🔴 रात ${n}/5`} opacity={fade(t, s('s6p4-paanch').start + 0.3, K.go, 0.2)} top={46} red size={42} />);
  }
  const b1 = fade(t, K.go, s('s6p4-baaki').end + 0.6, 0.25);
  if (b1 > 0) {
    els.push(
      <YtPill key="b1" label="🔴 रात 4/5 · एक रात बाकी" opacity={b1} top={46} red size={40} />,
    );
  }
  const n1 = fade(t, K.night + 0.2, K.climb, 0.3);
  if (n1 > 0) els.push(<YtPill key="n1" label="🔴 रात 4/5" opacity={n1 * 0.9} top={46} red size={36} />);

  const r1 = fade(t, K.niyam + 0.2, K.eyes + 0.2, 0.3);
  const r2 = fade(t, tl.word('s6p4-amma-niyam', 'और प्रेत'), K.eyes + 1.4, 0.25);
  if (r1 > 0 || r2 > 0) {
    els.push(<YtBand key="rb" top={600} h={340} opacity={Math.max(r1, r2)} />);
  }
  if (r1 > 0) {
    els.push(
      <div key="r1" style={{ ...text(58, '#f4f4f4', FONT.title), top: 650, opacity: r1 }}>
        जिसे जाने न दिया जाए… वो पाँचवीं रात प्रेत बन जाता है।
      </div>,
    );
  }
  if (r2 > 0) {
    els.push(
      <div key="r2" style={{ ...text(68, RED, FONT.title), top: 760, opacity: r2, textShadow: redGlow }}>
        और प्रेत… अकेला नहीं जाता।
      </div>,
    );
  }

  if (t >= K.shrink && t < K.end) {
    const flip = t >= K.bell;
    const pop = flip ? 1 + 0.26 * (1 - prog(t, K.bell, K.bell + 0.35)) : 1;
    els.push(
      <div key="c1" style={{ position: 'absolute', inset: 0, transform: `scale(${pop})`, transformOrigin: '960px 74px' }}>
        <YtPill label={flip ? '🔴 रात 5/5' : '🔴 रात 4/5'} opacity={prog(t, K.shrink, K.shrink + 0.4)} top={46} red size={flip ? 50 : 40} />
      </div>,
    );
  }

  if (t >= K.end) {
    const out = 1 - prog(t, END - LOOP - 0.4, END - LOOP);
    const a = (d: number, len = 0.4) => interpolate(t, [K.end + d, K.end + d + len], [0, 1], clamp) * out;
    els.push(
      <div key="e0" style={{ ...text(54, RED, FONT.title), ...END_COL, top: 130, opacity: a(0.1), textShadow: redGlow }}>
        पापा ने माँ को कभी जवाब क्यों नहीं दिया?
      </div>,
      <div key="e3" style={{ position: 'absolute', top: 265, ...END_COL, display: 'flex', justifyContent: 'center', opacity: a(0.9) }}>
        <YtPill label="🔴 रात 4/5 → 5/5" opacity={1} top={0} red size={38} />
      </div>,
      <div key="nx" style={{ position: 'absolute', top: 370, ...END_COL, opacity: a(1.3) }}>
        <div style={{ ...text(82, RED, FONT.title), position: 'relative', left: 0, width: END_COL.width, textShadow: redGlow }}>PART 5 में…</div>
        <div style={{ ...text(56, '#f4f4f4', FONT.title), position: 'relative', left: 0, width: END_COL.width, marginTop: 8 }}>किसकी चिता चार दिन पहले जल चुकी है?</div>
      </div>,
      <ChannelName key="ch" top={600} opacity={a(1.9)} />,
      <SubscribeButton key="sb" t={t} top={720} opacity={a(2.2)} />,
      <InstaLine key="in" top={870} opacity={a(2.6)} />,
    );
  }
  return <>{els}</>;
};

export const YtS6Part4: React.FC<{ silent?: boolean }> = ({ silent = false }) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const inW = (a: number, b: number) => t >= a && t < b;
  const quiet = inW(K.roof + 1.0, JS2) || inW(s('s6p4-dhaaga').end, JS3) || inW(K.black, JS1);
  const shake = quiet ? 0.6
    : inW(JS1, JS1 + 0.35) ? 26
      : inW(JS2, JS2 + 0.35) ? 30
        : inW(JS3, DROP + 0.1) ? 30
          : inW(K.bell, K.bell + 0.35) ? 24
            : inW(K.back, K.lens) ? 3
              : 2.5;
  const capsOff =
    inW(K.title, K.dawn) ||
    inW(JS1 - 0.05, JS1 + 0.6) ||
    inW(JS2 - 0.05, JS2 + 0.6) ||
    inW(JS3 - 0.05, DROP + 0.3) ||
    inW(K.niyam, K.eyes + 1.4) ||
    t >= K.bell - 0.05;

  return (
    <YtS6Shell
      t={t}
      tl={tl}
      focus={focusAt(t)}
      shake={shake}
      grade={grade(t)}
      shot={<Shot t={t} frame={Math.floor(t * 30)} />}
      overlays={<Overlays t={t} />}
      flashes={[
        { at: K.pop, color: '#ff2020', peak: 0.2, dur: 0.3 },
        { at: JS1, color: '#eef3ff', peak: 0.35, dur: 0.15 },
        { at: JS2, color: '#d8d4cc', peak: 0.4, dur: 0.2 },
        { at: JS3, color: '#eef3ff', peak: 0.45, dur: 0.2 },
        { at: K.bell, color: '#8a0a10', peak: 0.45, dur: 0.25 },
      ]}
      showCaptions={!capsOff}
      hidden={['s6p4-recap', 's6p4-hook2']}
      endCard={t >= K.end && t < END - LOOP}
      sound={<SoundDesign />}
      silent={silent}
    />
  );
};

