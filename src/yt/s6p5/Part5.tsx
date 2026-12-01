import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT } from '../../lib/fonts';
import { ChannelName, END_COL, InstaLine, SubscribeButton, ytText as text } from '../../lib/yt';
import { grade, K, Shot, SoundDesign, tl } from '../../s6p5/Part5';
import { fade, prog, RED, redGlow, YtBand, YtHookText, YtPill, YtS6Shell } from '../s6-full/partShell';

const s = tl.seg;
const w = tl.word;
const END = tl.duration;
const LOOP = 0.6;
const clamp = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };

const focusAt = (t: number): number => {
  if (t >= END - LOOP) return 1080;
  if (t < K.title) return 1080;
  if (t < K.bhor) return 960;
  if (t < K.arthiIn) return 1220;
  if (t < K.arthiOut) return 1120;
  if (t < K.ash) return 1220;
  if (t < K.amma) return 1080;
  if (t < K.thaali) return 980;
  if (t < K.eyes) return 1160;
  if (t < K.chhann) return 760;
  if (t < K.door) return 1180;
  if (t < K.relief) return 1040;
  if (t < K.js1) return 1140;
  if (t < K.feet) return 1060;
  if (t < K.wall) return 1000;
  if (t < K.clock) return 1220;
  if (t < K.tin) return 860;
  if (t < K.reveal) return 1260;
  if (t < K.sach) return 1240;
  if (t < K.maa) return 920;
  if (t < K.kalash) return 920;
  if (t < K.lucknow) return 1000;
  if (t < K.van) return 960;
  if (t < K.slip) return 960;
  if (t < K.wrist) return 840;
  if (t < K.topi) return 1140;
  if (t < K.twist) return 880;
  if (t < K.twistOff) return 960;
  if (t < K.kursi) return 1080;
  if (t < K.chutki) return 1080;
  if (t < K.cliff) return 1080;
  if (t < K.face) return 1160;
  if (t < K.papa) return 940;
  if (t < K.end) return 1020;
  return 960;
};

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  const hk = t < K.end ? interpolate(t, [K.title - 0.3, K.title], [1, 0], clamp) : prog(t, END - LOOP, END - 0.2);
  const recap = fade(t, 0.05, s('s6p5-recap').end + 0.2, 0.3);
  if (hk > 0) {
    const pop = w('s6p5-hook2', 'जवाब');
    const red = t < K.end ? interpolate(t, [pop - 0.05, pop + 0.12], [0, 1], clamp) : 0;
    els.push(
      <YtHookText
        key="hk"
        opacity={hk}
        redOpacity={hk * red}
        redScale={1.16 - 0.16 * red}
        recap={recap}
        line1={<>आज रात… किसी अपने को आवाज़ देना</>}
        line2={<>जवाब न आए… तो?</>}
      />,
    );
  } else if (recap > 0) {
    els.push(<YtPill key="rc" label="पिछले भाग में…" opacity={recap} top={46} size={34} />);
  }

  if (t >= K.title && t < K.bhor) {
    const a = (d: number) => interpolate(t, [K.title + d, K.title + d + 0.25], [0, 1], clamp) * interpolate(t, [K.bhor - 0.2, K.bhor], [1, 0], clamp);
    els.push(
      <div key="t2" style={{ ...text(180, '#f4f4f4', FONT.title), top: 200, opacity: a(0), textShadow: redGlow }}>चौथा कंधा</div>,
      <div key="t3" style={{ ...text(54, '#ff3b3b'), top: 470, opacity: a(0.15), textShadow: redGlow }}>PART 5</div>,
      <YtPill key="t4" label="🔴 रात 5/5 · पहला पहर" opacity={a(0.3)} top={560} red size={42} />,
      <YtPill key="t5" label="कंधे 3/4 · आधी रात तक" opacity={a(0.42)} top={650} size={36} />,
    );
  }

  const k34 = fade(t, K.arthiIn + 0.05, K.arthiOut, 0.15);
  if (k34 > 0) els.push(<YtPill key="k34" label="कंधे 3/4" opacity={k34} top={46} />);

  const ny = fade(t, K.niyam, s('s6p5-amma-aaj').end + 0.4, 0.3);
  if (ny > 0) {
    els.push(
      <YtBand key="nyb" top={600} h={280} opacity={ny} />,
      <div key="ny" style={{ ...text(64, '#f4f4f4', FONT.title), top: 680, opacity: ny }}>
        जिसे जाने न दिया जाए… वो अकेला नहीं जाता
      </div>,
    );
  }

  if (t >= K.m58 - 0.05 && t < K.tin) {
    const label = t < K.m59 ? '🕛 11:58' : t < K.m60 ? '🕛 11:59' : '🕛 12:00';
    els.push(<YtPill key="clk" label={label} opacity={fade(t, K.m58 - 0.05, K.tin, 0.2)} top={46} red={t >= K.m60} size={46} />);
  }
  const k34b = fade(t, K.reveal + 0.6, K.sach, 0.3);
  if (k34b > 0) els.push(<YtPill key="k34b" label="कंधे 3/4" opacity={k34b} top={46} />);

  const tw = fade(t, K.twist, K.twistOff, 0.25);
  if (tw > 0) {
    els.push(
      <div key="tw1" style={{ ...text(82, '#f4f4f4', FONT.title), top: 360, opacity: tw }}>
        पापा पाँच दिन पहले ही मर चुके थे।
      </div>,
      <div
        key="tw2"
        style={{
          ...text(86, RED, FONT.title),
          top: 520,
          opacity: tw * interpolate(t, [w('s6p5-mare-the', 'अर्थी') - 0.3, w('s6p5-mare-the', 'अर्थी')], [0, 1], clamp),
          textShadow: redGlow,
        }}
      >
        वो अर्थी… उन्हीं की थी।
      </div>,
    );
  }

  if (t >= K.end) {
    const out = 1 - prog(t, END - LOOP - 0.4, END - LOOP);
    const a = (d: number, len = 0.35) => interpolate(t, [K.end + d, K.end + d + len], [0, 1], clamp) * out;
    els.push(
      <div key="e0" style={{ ...text(50, RED, FONT.title), ...END_COL, top: 130, opacity: a(0), textShadow: redGlow }}>
        पापा पाँच दिन से जा क्यों नहीं पा रहे थे?
      </div>,
      <div key="e1" style={{ position: 'absolute', top: 245, ...END_COL, display: 'flex', justifyContent: 'center', opacity: a(0.15) }}>
        <YtPill label="🔴 रात 5/5 · अभी बाकी है" opacity={1} top={0} red size={38} />
      </div>,
      <div key="e2" style={{ ...text(78, RED, FONT.title), ...END_COL, top: 350, opacity: a(0.3), textShadow: redGlow }}>PART 6 · आख़िरी भाग…</div>,
      <div key="e3" style={{ ...text(50, '#f4f4f4', FONT.title), ...END_COL, top: 460, opacity: a(0.5) }}>पापा जाएँगे, या चुटकी?</div>,
      <ChannelName key="ch" top={600} opacity={a(0.7)} />,
      <SubscribeButton key="sb" t={t} top={720} opacity={a(0.9)} />,
      <InstaLine key="in" top={870} opacity={a(1.1)} />,
    );
  }
  return <>{els}</>;
};

export const YtS6Part5: React.FC<{ silent?: boolean }> = ({ silent = false }) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const jolt =
    (t >= K.js1 && t < K.js1 + 0.35) ||
    (t >= K.js2 && t < K.js2 + 0.35) ||
    (t >= K.js3 && t < K.js3 + 0.35) ||
    (t >= K.topi + 0.3 && t < K.topi + 0.55);
  const shake = jolt ? 24 : 2.5;
  const showCaptions = t < K.end && !(t >= K.title && t < K.bhor) && !(t >= K.twist && t < K.twistOff);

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
        { at: K.js1, color: '#ff2a1a', peak: 0.4, dur: 0.2 },
        { at: K.js2, color: '#ff7a20', peak: 0.45, dur: 0.2 },
        { at: K.js3, color: '#f4f6ff', peak: 0.45, dur: 0.2 },
        ...(t >= K.lucknow && t < K.slip ? [{ at: K.lucknow, color: '#f4efe2', peak: 0.25, dur: 0.16 }] : []),
      ]}
      showCaptions={showCaptions}
      hidden={['s6p5-hook2', 's6p5-mare-the']}
      endCard={t >= K.end && t < END - LOOP}
      sound={<SoundDesign />}
      silent={silent}
    />
  );
};

