// YouTube (16:9) cut of Story 1 Chapter 2 Part 6, for the one-video "पूरी कहानी": it follows Chapter 1's post-credit
// directly, so the recap, title card, spoken CTA, end card and loop call are left out by the windows in s1-full/Full.tsx
// (YT6_WINDOWS). Shots, timeline and sound are the reel's own (src/s1p6).
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { clamp, ColorFlash, Flicker, Grain, Vignette } from '../../lib/effects';
import { FONT } from '../../lib/fonts';
import { Landscape, OUTLINE, YtBrand, YtCaptions, ytText as text } from '../../lib/yt';
import { B, RANGES, SoundDesign, T, tl } from '../../s1p6/Part6';

// Windows of Part 6's own timeline that the full video plays: hook, then from the tape to just before the CTA.
export const YT6_WINDOWS: [number, number][] = [
  [0, tl.scene('recap').start],
  [tl.scene('tape').start, tl.scene('cta').start],
];

// Stage-y each shot is centred on in the 16:9 frame.
const FOCUS: Record<string, number> = {
  hook: 1180, tape: 1018, w303: 1180, call1: 1130, chup: 1050, saans: 1000, call2: 1150, js2: 1120, thehrav: 1120,
  call3: 980, answer: 1000, rahat: 1080, js3: 1000, cliff: 1340, kiran: 1390, cta: 1180,
};
const RED = '#E0242E';
const fade = (t: number, a: number, b: number, f = 0.25) => interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);
const pill = (red?: boolean): React.CSSProperties => ({
  display: 'inline-block', padding: '6px 26px', borderRadius: 14, border: `3px solid ${red ? RED : '#8a8f9c'}`,
  background: red ? 'rgba(120,12,18,0.6)' : 'rgba(0,0,0,0.6)',
});

const Overlays: React.FC<{ t: number }> = ({ t }) => {
  const els: React.ReactNode[] = [];
  const hookEnd = tl.seg('p6-hook').end;
  if (t < hookEnd + 0.7) {
    const out = interpolate(t, [hookEnd + 0.3, hookEnd + 0.7], [1, 0], clamp);
    const pop = interpolate(t, [T.hookPop, T.hookPop + 0.12], [0, 1], clamp);
    els.push(
      <div key="hook" style={{ ...text(76), top: 90, opacity: out }}>
        आज रात… कोई मरा हुआ अपना… आपको पुकारे…
        <div style={{ fontSize: 88, color: RED, opacity: pop, textShadow: `0 0 30px rgba(224,36,46,0.7), ${OUTLINE}` }}>…तो जवाब मत देना।</div>
      </div>,
    );
  }
  const P = (key: string, a: number, b: number, label: string, red?: boolean) => {
    if (t >= a && t < b) els.push(<div key={key} style={{ ...text(40), top: 70, opacity: fade(t, a, b, 0.15) }}><span style={pill(red)}>{label}</span></div>);
  };
  P('ny', T.niyam, T.niyamEnd + 0.6, 'नियम: बरसी की रात = तीसरी पुकार भी', true);
  P('pn', T.pahli, T.w303, 'पहली का नाम: _ _ _');
  [B.js1, T.call2, T.call3].forEach((s, i) => P(`pk${i}`, s, s + 3.2, `पुकार ${i + 1}/3`, true));
  P('km', T.kiran + 0.6, T.yaadein, 'किरण = आरू की माँ');
  P('na', T.notAaru, T.raat, 'वो आरू नहीं था');
  P('r1', T.raat, T.cta, '🔴 रात 1/3', true);
  if (t >= T.w303 && t < T.w303 + 3) els.push(<div key="303" style={{ ...text(70, '#dfe6f5', FONT.title), top: 70, fontWeight: 400, opacity: fade(t, T.w303, T.w303 + 3) * 0.9 }}>3:03</div>);
  return <AbsoluteFill style={{ pointerEvents: 'none' }}>{els}<YtBrand /></AbsoluteFill>;
};

export const YtPart6: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const shot = RANGES.find((s) => t >= s.start && t < s.end) ?? RANGES[RANGES.length - 1];
  const fi = shot.fadeIn ?? 0.35, fo = shot.fadeOut ?? 0.25;
  const opacity = Math.min(
    fi > 0 ? interpolate(t, [shot.start, shot.start + fi], [0, 1], clamp) : 1,
    fo > 0 ? interpolate(t, [shot.end - fo, shot.end], [1, 0], clamp) : 1,
  );
  const C = shot.C;
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill style={{ opacity }}>
        <Flicker amount={0.05}>
          <Landscape focus={shot.scenes[0] === 'js3' && t >= B.js3 && t < B.js3 + 0.5 ? 560 : FOCUS[shot.scenes[0]] ?? 1100}><C t={t} tl={tl} start={shot.start} end={shot.end} /></Landscape>
        </Flicker>
      </AbsoluteFill>
      <Vignette />
      <Grain />
      <ColorFlash t={t} at={B.js1} color="#ffffff" peak={0.3} dur={0.15} />
      <ColorFlash t={t} at={B.js2} peak={0.4} dur={0.2} />
      <ColorFlash t={t} at={B.js3} color="#ffffff" peak={0.5} dur={0.25} />
      <ColorFlash t={t} at={B.touch} peak={0.3} dur={0.1} />
      <Overlays t={t} />
      <YtCaptions t={t} tl={tl} hidden={['p6-hook']} />
      <SoundDesign />
    </AbsoluteFill>
  );
};
