import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { FONT } from './fonts';
import { clamp } from './effects';
import type { Seg, Timeline } from './timeline';

// Who is speaking decides the look: the thing at the door is red, real Maa is cold white, Nani's memory is sepia.
// Any voice coming through the door / from the courtyard is "वो", whoever's voice it borrowed.
const TOON: Record<string, string> = { APARNA: '#ffd1e3', ARSHITA: '#ffe680', RIYA: '#b8ffd0', KHANNA: '#d6e4ff' };

const styleFor = (s: Seg) => {
  // Comedy: each girl has her own colour, Khanna Ma'am is chalk-blue; the round cartoon font.
  if (TOON[s.voice]) return { color: TOON[s.voice], size: 78, font: FONT.bubbly, glow: 'rgba(0,0,0,0)' };
  // Story 4: Dishu's vlog is warm; in the tunnel (and the copy's whisper) she is cold or red; the call is screen-blue.
  if (s.voice === 'DISHU') {
    if (s.fx === 'whisper-around') return { color: '#E0242E', size: 100, font: FONT.caption, glow: 'rgba(224,36,46,0.6)' };
    if (s.fx === 'phone-tunnel') return { color: '#A8DCFF', size: 86, font: FONT.caption, glow: 'rgba(90,170,255,0.35)' };
    if (s.fx === 'tunnel' || s.fx === 'ear') return { color: '#CFE3FF', size: 96, font: FONT.caption, glow: 'rgba(150,190,255,0.45)' };
    return { color: '#FFE7A8', size: 86, font: FONT.caption, glow: 'rgba(255,200,90,0.3)' };
  }
  if (s.voice === 'DHANIRAM') return { color: '#F3D3A6', size: 86, font: FONT.memory, glow: 'rgba(240,170,90,0.35)' };
  // Story 6: Amma at her window and the register munshi are old saffron-white; the bearers' whisper is red.
  if (s.voice === 'AMMA' || s.voice === 'BABU') return { color: '#F3D3A6', size: 86, font: FONT.memory, glow: 'rgba(240,170,90,0.35)' };
  if (s.voice === 'PITAR') return { color: '#E0242E', size: 120, font: FONT.caption, glow: 'rgba(224,36,46,0.6)' };
  if (s.voice === 'CHUTKI') return { color: '#FFC9D6', size: 88, font: FONT.caption, glow: 'rgba(255,120,160,0.35)' };
  if (s.voice === 'DUKAANDAAR') return { color: '#F3D3A6', size: 86, font: FONT.memory, glow: 'rgba(240,170,90,0.35)' };  // Story 2: Munia (green lehenga) is pale green wherever her voice comes from; Sunny on the phone is screen-blue.
  if (s.voice === 'MUNIA') return { color: '#A8F0B0', size: 90, font: FONT.caption, glow: 'rgba(80,220,120,0.45)' };
  if (s.voice === 'SUNNY') return { color: '#A8DCFF', size: 84, font: FONT.caption, glow: 'rgba(90,170,255,0.35)' };
  if (s.fx === 'whisper-around') return { color: '#E0242E', size: 100, font: FONT.caption, glow: 'rgba(224,36,46,0.6)' };
  if (s.voice === 'DADI') {
    return s.fx === 'demon'
      ? { color: '#FF2D38', size: 118, font: FONT.caption, glow: 'rgba(255,30,40,0.75)' }
      : { color: '#F3D3A6', size: 84, font: FONT.memory, glow: 'rgba(240,170,90,0.35)' };
  }
  if (s.voice === 'CHACHI') return { color: '#D4C8BF', size: 84, font: FONT.caption, glow: 'rgba(180,170,165,0.28)' };
  if (s.voice === 'CHACHA' || s.voice === 'BAPU') return { color: '#EBD3A4', size: 84, font: FONT.memory, glow: 'rgba(235,190,120,0.3)' };
  if (s.fx === 'far' || s.fx === 'door' || s.fx === 'demon') return { color: '#E0242E', size: 112, font: FONT.caption, glow: 'rgba(224,36,46,0.55)' };
  if (s.voice === 'MAA') return { color: '#D6E4FF', size: 84, font: FONT.caption, glow: 'rgba(120,160,255,0.35)' };
  if (s.id.startsWith('s8') && s.voice === 'NANI') return { color: '#F3D3A6', size: 84, font: FONT.memory, glow: 'rgba(240,170,90,0.35)' };
  if (s.voice === 'NAKHCHUNI') return { color: '#E0242E', size: 112, font: FONT.caption, glow: 'rgba(224,36,46,0.65)' };
  // The fake tape (Part 4) must look exactly like real Nani's tapes: red would give the twist away.
  if (s.voice === 'NANI' && (s.fx === 'memory' || s.fx?.startsWith('cassette') || s.fx === 'fake-nani')) return { color: '#EBD3A4', size: 84, font: FONT.memory, glow: 'rgba(235,190,120,0.3)' };
  if (s.voice === 'NANI') return { color: '#FF3B3B', size: 92, font: FONT.memory, glow: 'rgba(255,40,40,0.7)' };
  // Story 2: the puppeteer's boli is red; Kesar Bai is old saffron-white; anything off a camera is pale green.
  if (s.fx?.startsWith('boli')) return { color: '#E0242E', size: 116, font: FONT.caption, glow: 'rgba(224,36,46,0.6)' };
  if (s.voice === 'KESAR') return { color: '#F3D3A6', size: 86, font: FONT.memory, glow: 'rgba(240,170,90,0.35)' };
  if (s.fx === 'footage') return { color: '#C6F5C2', size: 88, font: FONT.caption, glow: 'rgba(120,255,140,0.35)' };
  return { color: '#F4F4F4', size: 84, font: FONT.caption, glow: 'rgba(0,0,0,0)' };
};

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 28px rgba(0,0,0,0.95)';

export const Captions: React.FC<{ t: number; tl: Timeline; hidden: string[]; top?: number }> = ({ t, tl, hidden, top = 1130 }) => {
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
          position: 'absolute', top, left: 90, width: 900, textAlign: 'center',
          transform: `scale(${pop})`, opacity: op,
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
