// YouTube (16:9) versions of the vertical reels. The shots are still drawn on the 1080x1920 stage:
// `Landscape` shows a 1080-tall slice of it around `focus`, over a blurred copy of the same shot filling the sides.
import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { FONT } from './fonts';
import { clamp } from './effects';
import type { Seg, Timeline } from './timeline';

export const YT = { width: 1920, height: 1080 };
const STAGE = { width: 1080, height: 1920 };

// Where the stage's top edge sits so that stage-y `focus` lands mid-frame, without showing past the stage.
const stageTop = (focus: number, s: number) => Math.min(0, Math.max(YT.height - STAGE.height * s, YT.height / 2 - focus * s));

const stage = (s: number, top: number): React.CSSProperties => ({
  position: 'absolute', left: 0, top, width: STAGE.width, height: STAGE.height,
  transform: `scale(${s})`, transformOrigin: '0 0', overflow: 'hidden',
});

const FEATHER = 'linear-gradient(to right, transparent, #000 110px, #000 calc(100% - 110px), transparent)';

// Opt-in full-screen mode: inside <YtFill>, every Landscape shot is zoomed to fill the whole 16:9 frame (a
// 1080/1.78 ≈ 607px-tall slice of the stage around `focus`) instead of a 1080-wide column over blurred sides.
// Only the compositions that wrap themselves in <YtFill> change; everything else keeps the column look.
const FillContext = React.createContext(false);
export const YtFill: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <FillContext.Provider value>{children}</FillContext.Provider>
);

// focus: stage-y to centre on (usually the shot's Camera origin). scale: 1 = same size as the reel.
export const Landscape: React.FC<{ children: React.ReactNode; focus?: number; scale?: number }> = ({ children, focus = 960, scale = 1 }) => {
  const full = React.useContext(FillContext);
  const fill = YT.width / STAGE.width;
  if (full) {
    return (
      <AbsoluteFill style={{ overflow: 'hidden', background: '#000' }}>
        <div style={stage(fill, stageTop(focus, fill))}>{children}</div>
      </AbsoluteFill>
    );
  }
  const w = STAGE.width * scale;
  return (
    <AbsoluteFill style={{ overflow: 'hidden', background: '#000' }}>
      <AbsoluteFill style={{ filter: 'blur(26px) brightness(0.42) saturate(0.8)' }}>
        <div style={stage(fill, stageTop(focus, fill))}>{children}</div>
      </AbsoluteFill>
      <div style={{ position: 'absolute', left: (YT.width - w) / 2, top: 0, width: w, height: YT.height, overflow: 'hidden', WebkitMaskImage: FEATHER, maskImage: FEATHER }}>
        <div style={stage(scale, stageTop(focus, scale))}>{children}</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Text ----------

export const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 28px rgba(0,0,0,0.95)';

// Centred across the 16:9 frame. Pass `left`/`width` to put it in a column instead.
export const ytText = (size: number, color = '#F4F4F4', font = FONT.caption): React.CSSProperties => ({
  position: 'absolute', left: 160, width: 1600, textAlign: 'center', fontFamily: font, fontWeight: 800,
  fontSize: size, lineHeight: 1.25, color, textShadow: OUTLINE,
});

// End-card text lives in the left column, leaving the right half free for YouTube's end-screen elements.
export const END_COL = { left: 100, width: 900 };

// The channel as it reads on YouTube; the Instagram handle is the same.
export const CHANNEL = 'Haunted Toons | Horror Stories';
export const HANDLE = '@hauntedtoons.horror';

// HauntedToons watermark, on every frame: small, top-right.
export const YtBrand: React.FC = () => (
  <div style={{ position: 'absolute', top: 40, right: 48, fontFamily: FONT.caption, fontWeight: 800, fontSize: 28, color: '#ffffff', opacity: 0.55, textShadow: OUTLINE, letterSpacing: 1 }}>
    <span style={{ color: '#ff4a4a' }}>◉</span> {HANDLE}
  </div>
);

// End card: the channel name and handle, over the Subscribe button.
export const ChannelName: React.FC<{ top: number; opacity: number; left?: number; width?: number }> = ({ top, opacity, left = END_COL.left, width = END_COL.width }) => (
  <div style={{ position: 'absolute', top, left, width, textAlign: 'center', opacity, fontFamily: FONT.caption, fontWeight: 800, fontSize: 40, lineHeight: 1.25, color: '#f4f4f4', textShadow: OUTLINE }}>
    <span style={{ color: '#ff3b3b' }}>▶</span> {CHANNEL}
    <div style={{ fontSize: 32, color: '#cfd8e6' }}>{HANDLE}</div>
  </div>
);

// End card, last line: follow on Instagram too.
export const InstaLine: React.FC<{ top: number; opacity: number; left?: number; width?: number }> = ({ top, opacity, left = END_COL.left, width = END_COL.width }) => (
  <div style={{ position: 'absolute', top, left, width, display: 'flex', justifyContent: 'center', opacity }}>
    <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 38, color: '#fff', padding: '8px 30px', borderRadius: 40, background: 'linear-gradient(90deg, rgba(131,58,180,0.55), rgba(225,48,108,0.55), rgba(247,119,55,0.55))', textShadow: OUTLINE }}>
      📸 Instagram पे भी: {HANDLE}
    </div>
  </div>
);

// YouTube's version of the reels' "FOLLOW करो" button.
export const SubscribeButton: React.FC<{ t: number; top: number; opacity: number; left?: number; width?: number }> = ({
  t, top, opacity, left = END_COL.left, width = END_COL.width,
}) => (
  <div style={{ position: 'absolute', top, left, width, display: 'flex', justifyContent: 'center', opacity }}>
    <div style={{
      fontFamily: FONT.caption, fontWeight: 800, fontSize: 64, color: '#fff', padding: '12px 52px', border: '4px solid #E0242E',
      borderRadius: 18, background: 'rgba(179,18,27,0.28)', transform: `scale(${1 + Math.sin(t * 5) * 0.03})`, textShadow: OUTLINE,
    }}>
      🔔 SUBSCRIBE करो
    </div>
  </div>
);

// ---------- Captions ----------

// Same colour language as the reels' captions (Story 1 and Story 4 voices), sized for 16:9 and sitting low like subtitles.
const styleFor = (s: Seg) => {
  // Story 4: Dishu's vlog is warm; in the tunnel (and the copy's whisper) she is cold or red; the call is screen-blue.
  if (s.voice === 'DISHU') {
    if (s.fx === 'whisper-around') return { color: '#E0242E', size: 72, font: FONT.caption, glow: 'rgba(224,36,46,0.6)' };
    if (s.fx === 'phone-tunnel') return { color: '#A8DCFF', size: 62, font: FONT.caption, glow: 'rgba(90,170,255,0.35)' };
    if (s.fx === 'tunnel' || s.fx === 'ear') return { color: '#CFE3FF', size: 68, font: FONT.caption, glow: 'rgba(150,190,255,0.45)' };
    return { color: '#FFE7A8', size: 62, font: FONT.caption, glow: 'rgba(255,200,90,0.3)' };
  }
  if (s.id.startsWith('rs1-mimic-raghav')) return { color: '#E0242E', size: 76, font: FONT.caption, glow: 'rgba(224,36,46,0.6)' };
  if (s.voice === 'AMAN') {
    return s.fx === 'far'
      ? { color: '#FF9E9E', size: 62, font: FONT.caption, glow: 'rgba(255,90,90,0.45)' }
      : { color: '#BCE0FF', size: 62, font: FONT.caption, glow: 'rgba(130,190,255,0.4)' };
  }
  if (s.voice === 'DHABA') {
    return s.fx === 'cassette' || s.fx === 'cassette-chew'
      ? { color: '#FFD479', size: 60, font: FONT.caption, glow: 'rgba(255,190,70,0.45)' }
      : { color: '#F3D3A6', size: 62, font: FONT.memory, glow: 'rgba(240,170,90,0.35)' };
  }
  if (s.voice === 'GOPAL') {
    return s.fx === 'phone'
      ? { color: '#FFE08A', size: 64, font: FONT.caption, glow: 'rgba(255,180,50,0.4)' }
      : { color: '#F3D3A6', size: 62, font: FONT.memory, glow: 'rgba(240,170,90,0.35)' };
  }
  if (s.voice === 'DHANIRAM') return { color: '#F3D3A6', size: 62, font: FONT.memory, glow: 'rgba(240,170,90,0.35)' };
  if (s.fx === 'far' || s.fx === 'door' || s.fx === 'demon') return { color: '#E0242E', size: 80, font: FONT.caption, glow: 'rgba(224,36,46,0.55)' };
  if (s.voice === 'MAA') return { color: '#D6E4FF', size: 60, font: FONT.caption, glow: 'rgba(120,160,255,0.35)' };
  if (s.voice === 'PITAR') return { color: '#E0242E', size: 70, font: FONT.caption, glow: 'rgba(224,36,46,0.55)' };
  if (s.voice === 'CHUTKI') return { color: '#FFC9D6', size: 60, font: FONT.caption, glow: 'rgba(255,150,180,0.35)' };
  if (s.voice === 'AMMA' || s.voice === 'BABU' || s.voice === 'DUKAANDAAR') {
    return { color: '#F3D3A6', size: 62, font: FONT.memory, glow: 'rgba(240,170,90,0.35)' };
  }
  if (s.voice === 'NANI' && (s.fx === 'memory' || s.fx?.startsWith('cassette') || s.fx === 'fake-nani')) return { color: '#EBD3A4', size: 60, font: FONT.memory, glow: 'rgba(235,190,120,0.3)' };
  if (s.voice === 'NANI') return { color: '#FF3B3B', size: 66, font: FONT.memory, glow: 'rgba(255,40,40,0.7)' };
  if (s.voice === 'GHOST') return { color: '#FF3B3B', size: 74, font: FONT.caption, glow: 'rgba(255,40,40,0.7)' };
  if (s.voice === 'MASTER' || s.voice === 'PILOT') return { color: '#F3D3A6', size: 62, font: FONT.memory, glow: 'rgba(240,170,90,0.35)' };
  if (s.voice === 'BHOLA') return { color: '#BCE0FF', size: 62, font: FONT.caption, glow: 'rgba(130,190,255,0.4)' };
  return { color: '#F4F4F4', size: 60, font: FONT.caption, glow: 'rgba(0,0,0,0)' };
};

export const YtCaptions: React.FC<{ t: number; tl: Timeline; hidden: string[]; bottom?: number }> = ({ t, tl, hidden, bottom = 64 }) => {
  const seg = tl.segments.find((s) => s.captions.length > 0 && t >= s.start - 0.05 && t < s.end + 0.35);
  if (!seg || hidden.includes(seg.id)) return null;
  const caps = seg.captions;
  const idx = caps.findIndex((c, i) => t >= c.start - 0.05 && (i === caps.length - 1 || t < caps[i + 1].start - 0.05));
  if (idx < 0) return null;
  const c = caps[idx], st = styleFor(seg), local = t - c.start;
  const pop = interpolate(local, [-0.05, 0.08], [0.88, 1], clamp);
  const op = interpolate(local, [-0.05, 0.06], [0, 1], clamp) * interpolate(t, [seg.end + 0.15, seg.end + 0.35], [1, 0], clamp);
  const words = c.text.split(' ');
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute', bottom, left: 210, width: 1500, textAlign: 'center',
          transform: `scale(${pop})`, transformOrigin: '50% 100%', opacity: op,
          fontFamily: st.font, fontWeight: 800, fontSize: st.size, lineHeight: 1.3, color: st.color,
          textShadow: `0 0 22px ${st.glow}, ${OUTLINE}`,
        }}
      >
        {words.map((w, i) => (
          <span key={i} style={w.includes('आरू') ? { color: '#E0242E', textShadow: `0 0 26px rgba(224,36,46,0.7), ${OUTLINE}` } : undefined}>
            {w}{i < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};
