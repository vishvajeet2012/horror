// Reel covers for Story 1 (जवाब मत देना) and Story 2 (कठपुतली): the scariest frame of each part with the
// series name, "भाग N" big in red and the part's title — the same layout as तेरह दिन's covers. One cover per
// frame (fps 1): frames 0-4 are Story 1 parts 1-5, frames 5-9 Story 2. Frames live in public/covers/.
import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';
import { FONT } from '../lib/fonts';

const INK = '#060505', PAPER = '#efe7d6', RED = '#d22a1e';
const OUTLINE = '0 0 6px #000, 0 0 6px #000, 0 4px 10px #000, 0 0 30px rgba(0,0,0,0.95)';

type Cover = { series: string; part: number; title: string; src: string; dy?: number; bandTop?: number; bandOp?: number; tag?: string };
const COVERS: Cover[] = [
  { series: 'जवाब मत देना', part: 1, title: 'पहली पुकार', src: 'covers/s1p1.jpg' },
  { series: 'जवाब मत देना', part: 2, title: 'आधा नियम', src: 'covers/s1p2.jpg' },
  { series: 'जवाब मत देना', part: 3, title: 'कुएँ का राज़', src: 'covers/s1p3.jpg', dy: -430 },
  { series: 'जवाब मत देना', part: 4, title: 'असली नाम', src: 'covers/s1p4.jpg' },
  { series: 'जवाब मत देना', part: 5, title: 'तीसरी पुकार', src: 'covers/s1p5.jpg', tag: 'FINAL' },
  { series: 'कठपुतली', part: 1, title: 'पधारो सा', src: 'covers/s2p1.jpg' },
  { series: 'कठपुतली', part: 2, title: 'डोर', src: 'covers/s2p2.jpg' },
  { series: 'कठपुतली', part: 3, title: 'सात घुँघरू', src: 'covers/s2p3.jpg' },
  { series: 'कठपुतली', part: 4, title: 'कारख़ाना', src: 'covers/s2p4.jpg' },
  { series: 'कठपुतली', part: 5, title: 'सूत्रधार', src: 'covers/s2p5.jpg', tag: 'FINAL' },
];

export const StoryCovers: React.FC = () => {
  const c = COVERS[Math.min(COVERS.length - 1, useCurrentFrame())];
  const top = c.bandTop ?? 215;
  return (
    <AbsoluteFill style={{ background: INK }}>
      <Img src={staticFile(c.src)} style={{ position: 'absolute', left: 0, top: c.dy ?? 0, width: 1080, height: 1920 }} />
      <div style={{ position: 'absolute', left: 0, top, width: 1080, height: 425 - top, background: `rgba(0,0,0,${c.bandOp ?? 0.5})` }} />
      <div style={{ position: 'absolute', left: 0, top: 1180, width: 1080, height: 740, background: 'rgba(0,0,0,0.72)' }} />
      <div style={{ position: 'absolute', top: 250, width: 1080, textAlign: 'center', fontFamily: FONT.title, fontSize: 116, color: PAPER, textShadow: OUTLINE }}>{c.series}</div>
      <div style={{ position: 'absolute', top: 1230, width: 1080, display: 'flex', justifyContent: 'center' }}>
        <div style={{ fontFamily: FONT.title, fontSize: 190, lineHeight: 1.1, color: RED, padding: '0 50px', border: `8px solid ${PAPER}`, background: INK, textShadow: '0 0 4px #000' }}>भाग {c.part}</div>
      </div>
      <div style={{ position: 'absolute', top: 1500, width: 1080, textAlign: 'center', fontFamily: FONT.title, fontSize: 96, color: PAPER, textShadow: OUTLINE }}>{c.title}</div>
      {c.tag && <div style={{ position: 'absolute', top: 1180, width: 1080, display: 'flex', justifyContent: 'center' }}><div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 40, letterSpacing: 6, color: INK, background: PAPER, padding: '2px 26px' }}>{c.tag}</div></div>}
    </AbsoluteFill>
  );
};
