// Story 8 ("नाख़ून मत काटना") shared UI overlays, Rule 13 EndCards, Hook, TitleCard, Counters, and Audio Cue helpers.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile } from 'remotion';
import { clamp } from './effects';
import { FONT } from './fonts';
import type { TimelineData } from './timeline';

export type S8Timeline = ReturnType<typeof import('./timeline').makeTimeline>;

export const s8Prog = (t: number, a: number, b: number) =>
  Math.min(1, Math.max(0, (t - a) / Math.max(0.01, b - a)));

export const s8Lerp = (a: number, b: number, p: number) => a + (b - a) * p;

export const s8Fade = (t: number, a: number, b: number, f = 0.25) =>
  interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);

export const s8WordAt = (tl: { word: (id: string, w: string) => number }, id: string, word: string, fallback: number) => {
  try {
    return tl.word(id, word);
  } catch {
    return fallback;
  }
};

export const S8_OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';
export const S8_UI_RED = '#c0141c';
export const S8_RED_GLOW = `0 0 24px rgba(255,40,40,0.6), ${S8_OUTLINE}`;

export const s8TextStyle = (size: number, color = '#f4f4f4', font = FONT.caption): React.CSSProperties => ({
  position: 'absolute',
  left: 60,
  width: 960,
  textAlign: 'center',
  fontFamily: font,
  fontWeight: font === FONT.caption ? 800 : 400,
  fontSize: size,
  lineHeight: 1.25,
  color,
  textShadow: S8_OUTLINE,
});

// AGENTS.md Rule 4: handle watermark only, <= 26px, opacity <= 0.3
export const S8Brand: React.FC = () => (
  <div
    style={{
      position: 'absolute',
      top: 140,
      width: 1080,
      textAlign: 'center',
      fontFamily: FONT.caption,
      fontWeight: 800,
      fontSize: 26,
      color: '#ffffff',
      opacity: 0.3,
      textShadow: S8_OUTLINE,
      letterSpacing: 1,
    }}
  >
    @hauntedtoons.horror
  </div>
);

export const S8Pill: React.FC<{ label: string; opacity: number; top?: number; red?: boolean; size?: number }> = ({
  label,
  opacity,
  top = 250,
  red,
  size = 46,
}) => (
  <div style={{ position: 'absolute', top, width: 1080, display: 'flex', justifyContent: 'center', opacity }}>
    <div
      style={{
        fontFamily: FONT.caption,
        fontWeight: 800,
        fontSize: size,
        color: '#fff',
        padding: '6px 30px',
        borderRadius: 14,
        border: red ? `4px solid ${S8_UI_RED}` : '2px solid rgba(232,163,61,0.45)',
        background: red ? 'rgba(120,10,16,0.68)' : 'rgba(5,7,12,0.68)',
        textShadow: S8_OUTLINE,
        letterSpacing: 1,
      }}
    >
      {label}
    </div>
  </div>
);

// AGENTS.md Rule 3 & Rule 7: TitleCard <= 1.6s, NO "प्रस्तुत करता है", starting counter only
export const S8TitleCard: React.FC<{
  t: number;
  start: number;
  end: number;
  partLabel: string;
  subLabel: string;
  counterLabel?: string;
  title?: string;
}> = ({ t, start, end, partLabel, subLabel, counterLabel, title = 'नाख़ून मत काटना' }) => {
  if (t < start || t >= end) return null;
  const a = s8Fade(t, start, end, 0.25);
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div style={{ ...s8TextStyle(46, '#ff9a3d'), top: 590, opacity: a, letterSpacing: 4 }}>{partLabel}</div>
      <div style={{ ...s8TextStyle(112, '#fff5e4', FONT.title), top: 655, opacity: a, lineHeight: 1.15 }}>
        {title}
      </div>
      <div style={{ ...s8TextStyle(48, '#ffd29d'), top: 820, opacity: a, letterSpacing: 2 }}>{subLabel}</div>
      {counterLabel && (
        <div style={{ ...s8TextStyle(44, '#ff666b'), top: 905, opacity: a, letterSpacing: 2 }}>{counterLabel}</div>
      )}
    </AbsoluteFill>
  );
};

// AGENTS.md Rule 1 & Rule 8: Frame-0 Hook (>= 84px) returning in final SEAM..END loop without red pop
export const S8HookOverlay: React.FC<{
  t: number;
  hookEnd: number;
  popAt: number;
  seam: number;
  end: number;
  cta: number;
  line1: string;
  line2Red: string;
  line1Size?: number;
  line2Size?: number;
  top?: number;
}> = ({
  t,
  hookEnd,
  popAt,
  seam,
  end,
  cta,
  line1,
  line2Red,
  line1Size = 86,
  line2Size = 96,
  top = 390,
}) => {
  const hk = t < cta - 0.5 ? interpolate(t, [hookEnd + 0.05, hookEnd + 0.25], [1, 0], clamp) : s8Prog(t, seam, end - 0.22);
  if (hk <= 0) return null;
  const red = t < cta - 0.5 ? interpolate(t, [popAt - 0.05, popAt + 0.14], [0, 1], clamp) : 0;
  return (
    <div style={{ position: 'absolute', top, left: 60, width: 960, opacity: hk, pointerEvents: 'none' }}>
      <div style={{ ...s8TextStyle(line1Size, '#f4f4f4', FONT.title), position: 'relative', left: 0 }}>{line1}</div>
      {red > 0 && (
        <div
          style={{
            ...s8TextStyle(line2Size, S8_UI_RED, FONT.title),
            position: 'relative',
            left: 0,
            marginTop: 14,
            opacity: red,
            textShadow: S8_RED_GLOW,
            transform: `scale(${1.18 - 0.18 * red})`,
          }}
        >
          {line2Red}
        </div>
      )}
    </div>
  );
};

// AGENTS.md Rule 13: Part 1..4 EndCards + Chapter 1 Finale -> Chapter 2 Teaser EndCard
export const S8EndCard: React.FC<{
  t: number;
  cta: number;
  seam: number;
  nextPart?: 2 | 3 | 4 | 5 | 6;
  badge: string;
  question: string;
  commentPrompt?: string;
  finale?: boolean;
  chapterNext?: boolean;
}> = ({ t, cta, seam, nextPart, badge, question, commentPrompt, finale, chapterNext }) => {
  if (t < cta || t >= seam) return null;
  const lt = t - cta;
  const a = (d: number) =>
    interpolate(lt, [d, d + 0.35], [0, 1], clamp) * interpolate(t, [seam - 0.32, seam], [1, 0], clamp);
  const pulse = 1 + 0.03 * Math.sin(lt * 5);
  const heading = chapterNext
    ? 'CHAPTER 2 · PART 6 में…'
    : finale
      ? 'कहानी पूरी हुई'
      : nextPart === 5
        ? 'PART 5 · आख़िरी भाग…'
        : `PART ${nextPart} में…`;
  const buttonText = chapterNext
    ? 'FOLLOW करो · ताकि PART 6 मिस न हो'
    : finale
      ? 'FOLLOW करो · नई कहानी मिस न हो'
      : `FOLLOW करो · ताकि PART ${nextPart} मिस न हो`;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div style={{ ...s8TextStyle(40, '#ff8086'), top: 560, opacity: a(0.08), letterSpacing: 3 }}>{badge}</div>
      <div
        style={{
          ...s8TextStyle(chapterNext || nextPart === 5 ? 66 : finale ? 88 : 104, '#e0242e', FONT.title),
          top: 645,
          whiteSpace: 'nowrap',
          opacity: a(0.14),
          textShadow: S8_RED_GLOW,
        }}
      >
        {heading}
      </div>
      <div style={{ ...s8TextStyle(54, '#f4f4f4'), top: 810, opacity: a(0.32), lineHeight: 1.35 }}>{question}</div>
      {commentPrompt && (
        <div style={{ ...s8TextStyle(34, '#ffcf8f'), top: 965, opacity: a(0.45), lineHeight: 1.3 }}>{commentPrompt}</div>
      )}
      <div style={{ ...s8TextStyle(32, '#d8e4f5'), top: 1055, opacity: a(0.55) }}>@hauntedtoons.horror</div>
      <div
        style={{
          position: 'absolute',
          top: 1135,
          left: 140,
          width: 800,
          opacity: a(0.68),
          transform: `scale(${pulse})`,
          padding: '22px 24px',
          borderRadius: 18,
          background: 'rgba(180,16,24,0.88)',
          border: '3px solid #ff6b72',
          boxShadow: '0 0 32px rgba(255,40,40,0.45)',
          textAlign: 'center',
          fontFamily: FONT.caption,
          fontWeight: 800,
          fontSize: 40,
          color: '#fff',
          textShadow: S8_OUTLINE,
        }}
      >
        {buttonText}
      </div>
    </AbsoluteFill>
  );
};

// Audio ducking + Cue + Voiceover tracks shared across Story 8 parts
export const s8MakeDuck =
  (tlData: TimelineData) =>
  (t: number): number => {
    for (const seg of tlData.segments) {
      if (seg.overlay || !seg.captions?.length) continue;
      if (t >= seg.start - 0.05 && t <= seg.end + 0.08) return 0.42;
    }
    return 1;
  };

export const S8_BED_GAIN = 0.54;

export const s8IsHit = (src: string) =>
  /impacts\/|thriller-impact-swell|creature-scream|monster-scream|chudail-(hansi|rona)|scissors-snip|paper-rip|glass-crack|bone-breaking|blood-gore|fire-explosion|ghost-fire-swoosh|flame-out-swoosh|horror-swish|terror-sweep|terror-transition|reverse-riser|power-cut|old-door-lock|scary-wooden-door|door-bang|knocking-wooden-door|earth-thud|steel-clink/.test(
    src,
  );

export const s8IsBed = (src: string) =>
  /^sound\/(ambience|drones|music)\/|-loop|dhuni-fire|campfire-crackles|big-fire-flame|razai-drag|creaky-wood|nail-scratch|soil-shift|dogs-howling|dog-whimper|slow-heartbeat|fast-heartbeat|deep-drum-heartbeat|sleep-breathing|strong-breathing|creepy-heavy-breathing|creature-breath|whispers|well-drip|diya-flame/.test(
    src,
  );

export const s8ScareDip = (t: number, scares: readonly number[]) => {
  let d = 1;
  for (const at of scares) {
    d = Math.min(d, interpolate(t, [at - 2.35, at - 1.65, at - 0.04, at + 0.55], [1, 0.2, 0.2, 1], clamp));
  }
  return d;
};

export const S8SliceContext = React.createContext<{ from: number; to: number; fadeIn?: number; fadeOut?: number } | null>(null);

export const S8Cue: React.FC<{
  src: string;
  at: number;
  until?: number;
  vol: number;
  duck: (t: number) => number;
  scares?: readonly number[];
  fadeIn?: number;
  fadeOut?: number;
  loop?: boolean;
  bedGain?: number;
}> = ({ src, at, until, vol, duck, scares = [], fadeIn = 0.04, fadeOut = 0.25, loop, bedGain: bedBase = S8_BED_GAIN }) => {
  const slice = React.useContext(S8SliceContext);
  const from = Math.max(0, Math.round(at * 30));
  const dur = until ? Math.max(1, Math.round((until - at) * 30)) : undefined;
  const hit = s8IsHit(src);
  const bed = s8IsBed(src);
  return (
    <Sequence from={from} durationInFrames={dur}>
      <Html5Audio
        src={staticFile(src)}
        loop={loop}
        volume={(f) => {
          const lt = f / 30;
          const tAbs = at + lt;
          const total = dur ? dur / 30 : 99;
          const fi = fadeIn > 0 ? Math.min(1, lt / fadeIn) : 1;
          const fo = fadeOut > 0 && until ? Math.min(1, (total - lt) / fadeOut) : 1;
          const sFi = slice?.fadeIn ?? 0.3;
          const sFo = slice?.fadeOut ?? 0.35;
          const sEnv = slice
            ? (sFi > 0 ? Math.min(1, Math.max(0, (tAbs - slice.from) / sFi)) : tAbs >= slice.from ? 1 : 0) *
              (sFo > 0 ? Math.min(1, Math.max(0, (slice.to - tAbs) / sFo)) : tAbs <= slice.to ? 1 : 0)
            : 1;
          const bedGain = bed ? bedBase * s8ScareDip(tAbs, scares) : 1;
          const dk = hit ? 1 : duck(tAbs);
          const v = vol * bedGain * fi * fo * sEnv * dk;
          return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0;
        }}
      />
    </Sequence>
  );
};

export const S8VoiceTracks: React.FC<{ tlData: TimelineData }> = ({ tlData }) => {
  const slice = React.useContext(S8SliceContext);
  const segs = slice
    ? tlData.segments.filter((seg) => seg.end > slice.from + 0.05 && seg.start < slice.to - 0.05)
    : tlData.segments;
  return (
    <>
      {segs.map((seg) => (
        <Sequence key={seg.id} from={Math.max(0, Math.round(seg.start * 30))}>
          <Html5Audio src={staticFile(seg.file)} volume={1} />
        </Sequence>
      ))}
    </>
  );
};

